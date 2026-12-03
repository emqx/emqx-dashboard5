<template>
  <!-- TODO: check before-close logic -->
  <el-drawer
    v-model="isDrawerShow"
    append-to-body
    destroy-on-close
    :title="title"
    :before-close="checkBeforeClose"
    :close-on-click-modal="false"
    :show-close="!isMutatingTrusts"
    @open="handleOpen"
    @closed="handleClosed"
  >
    <template #default>
      <!-- For correct init CertFileInput component-->
      <div class="placeholder h-96" v-if="isLoading" :loading="isLoading"></div>
      <CertBundleCreateForm
        v-else
        ref="formRef"
        v-model="formData"
        :is-editing="isEditing"
        :disabled="isSubmitting || isMutatingTrusts"
        :global-only="globalOnly"
        :resource-namespace="resourceNamespace"
      >
        <template
          v-if="isDrawerShow && bundleName && !namespace && formData.name === bundleName"
          #ca
        >
          <TrustedCaCertificates
            :key="bundleName"
            v-model:ca-file="formData.ca"
            v-model:mutating="isMutatingTrusts"
            :bundle-name="bundleName"
            :ca-file-path="initialFormData.ca"
            :can-manage="canManageTrustedCas"
            :disabled="isSubmitting"
            :refresh-ca-file="refreshCaFile"
            @in-use="showCertInUse"
          />
        </template>
      </CertBundleCreateForm>
    </template>
    <template #footer>
      <CancelButton @click="isDrawerShow = false" :disabled="isSubmitting || isMutatingTrusts" />
      <el-button
        type="primary"
        :loading="isSubmitting"
        :disabled="isLoading || isMutatingTrusts"
        @click="submit"
      >
        {{ isEditing ? t('Base.update') : t('Base.create') }}
      </el-button>
    </template>
  </el-drawer>
  <CertBundleInUseDialog
    v-model="isInUseDialogShow"
    :referencing-configs="referencingConfigs"
    is-cert-file
  />
</template>

<script lang="ts" setup>
import CertBundleInUseDialog from '@/components/TLSConfig/CertBundleInUseDialog.vue'
import type { CertBundleForm, ReferencingConfigs } from '@/hooks/useCertBundle'
import { CertBundleIn, ManagedCerts } from '@/types/typeAlias'
import type { FormInstance } from 'element-plus'
import CertBundleCreateForm from './CertBundleForm.vue'
import TrustedCaCertificates from './TrustedCaCertificates.vue'

const props = defineProps<{
  modelValue: boolean
  bundleName?: string
  namespace?: string
  canManageTrustedCas?: boolean
  /**
   * not data integration
   */
  globalOnly?: boolean
  /** Restrict inline certificate creation to the resource namespace. */
  resourceNamespace?: string
}>()
const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: ManagedCerts): void
}>()

const { t } = useI18n()

const title = computed(() =>
  props.bundleName ? t('Base.editManagedCerts') : t('Base.createManagedCerts'),
)

const isDrawerShow = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  },
})

const isEditing = computed(() => !!props.bundleName)

const { createEmptyCertBundleForm, getCertBundleInfo: queryBundleInfo } = useCertBundle()
const formData = ref<CertBundleForm>(createEmptyCertBundleForm())
const initialFormData = ref<CertBundleForm>(createEmptyCertBundleForm())
const hasCaFileChanges = computed(
  () => (formData.value.ca ?? '') !== (initialFormData.value.ca ?? ''),
)
const isMutatingTrusts = ref(false)

const formRef = useTemplateRef<FormInstance>('formRef')

const isLoading = ref(false)
const getBundleInfo = async () => {
  const { bundleName, namespace } = props
  if (!bundleName) {
    return
  }
  try {
    isLoading.value = true
    const info = await queryBundleInfo(bundleName, namespace)
    if (!isDrawerShow.value || bundleName !== props.bundleName || namespace !== props.namespace) {
      return
    }
    const infoKeys = Object.keys(info) as (keyof CertBundleIn)[]
    const bundleInfo = infoKeys.reduce((acc: CertBundleIn, key): CertBundleIn => {
      if (info[key]) {
        acc[key] = info[key].path
      }
      return acc
    }, {})
    formData.value = {
      name: bundleName,
      namespace,
      ...bundleInfo,
    }
    initialFormData.value = cloneDeep(formData.value)
  } catch (error) {
    //
  } finally {
    if (bundleName === props.bundleName && namespace === props.namespace) {
      isLoading.value = false
    }
  }
}

const store = useStore()
const userNamespace = computed<string | undefined>(() => store.getters.userNamespace)
const handleOpen = async () => {
  if (props.bundleName) {
    await getBundleInfo()
  } else {
    formData.value.namespace = props.namespace ?? userNamespace.value
    initialFormData.value = cloneDeep(formData.value)
  }
}

const checkBeforeClose = async (done: () => void) => {
  if (isMutatingTrusts.value) {
    return
  }
  if (!isEqual(initialFormData.value, formData.value)) {
    await ElMessageBox.confirm(t('Base.unloadTip'), {
      confirmButtonText: t('Base.confirm'),
      cancelButtonText: t('Base.cancel'),
      type: 'warning',
    })
  }
  done()
}

const handleClosed = () => {
  isLoading.value = false
  formData.value = createEmptyCertBundleForm()
  initialFormData.value = createEmptyCertBundleForm()
}

const refreshCaFile = async (total?: number) => {
  if (total !== undefined && Boolean(initialFormData.value.ca) === total > 0) {
    return
  }
  try {
    const path = total === 0 ? undefined : (await queryBundleInfo(formData.value.name)).ca?.path
    if (!hasCaFileChanges.value) {
      formData.value.ca = path
    }
    initialFormData.value.ca = path
  } catch {
    // Errors are displayed by the HTTP client.
  }
}

const isSubmitting = ref(false)
const isInUseDialogShow = ref(false)
const referencingConfigs = ref<ReferencingConfigs>()
const showCertInUse = (configs: ReferencingConfigs) => {
  referencingConfigs.value = configs
  isInUseDialogShow.value = true
}

const { submitCertBundle, removeUselessCerts } = useCertBundle()

const finishSubmit = () => {
  const message = isEditing.value ? t('Base.updateSuccess') : t('Base.createSuccess')
  ElMessage.success(message)
  emit('submit', { namespace: formData.value.namespace, bundle_name: formData.value.name })
  isDrawerShow.value = false
}

const submit = async () => {
  if (isSubmitting.value || isMutatingTrusts.value) {
    return
  }
  isSubmitting.value = true
  try {
    await formRef.value?.validate()
    await submitCertBundle(formData.value, isEditing.value ? initialFormData.value : undefined)
    if (isEditing.value) {
      try {
        await removeUselessCerts(formData.value, initialFormData.value)
      } catch (removeError: any) {
        if (removeError?.referencingConfigs) {
          showCertInUse(removeError.referencingConfigs)
          return
        }
        throw removeError
      }
    }
    finishSubmit()
  } catch (error) {
    //
  } finally {
    isSubmitting.value = false
  }
}
</script>
