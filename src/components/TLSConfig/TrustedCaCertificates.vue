<template>
  <section class="mt-5">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h3 class="m-0">{{ t('BasicConfig.trustedCaCertificates') }}</h3>
      <div v-if="canManage && !isReplacingCaFile" class="flex flex-wrap gap-2">
        <el-button plain :disabled="actionsDisabled" @click="isAppendOpen = true">
          {{ t('BasicConfig.appendTrustedCa') }}
        </el-button>
        <el-button class="!ml-0" :disabled="actionsDisabled" @click="isReplacingCaFile = true">
          {{ caFileAction }}
        </el-button>
      </div>
    </div>
    <div v-if="caFilePath" class="mb-3 flex items-center gap-2 text-xs">
      <span class="min-w-0 flex-1 [overflow-wrap:anywhere]">
        {{ t('Base.filePath') }} · {{ caFilePath }}
      </span>
      <div class="flex shrink-0 items-center gap-1">
        <el-tooltip :content="t('Base.copyFilePath')" :trigger="['hover', 'focus']" placement="top">
          <el-button
            text
            size="small"
            :icon="DocumentCopy"
            :aria-label="t('Base.copyFilePath')"
            @click="copyText(caFilePath)"
          />
        </el-tooltip>
        <el-tooltip
          v-if="canManage && !isReplacingCaFile"
          :content="t('BasicConfig.deleteCaFile')"
          :trigger="['hover', 'focus']"
          placement="top"
        >
          <el-button
            class="!ml-0"
            text
            type="danger"
            size="small"
            :icon="Delete"
            :aria-label="t('BasicConfig.deleteCaFile')"
            :disabled="actionsDisabled"
            @click="handleDelete()"
          />
        </el-tooltip>
      </div>
    </div>
    <div v-if="isReplacingCaFile" class="mb-3">
      <el-form-item prop="ca" :label="caFileAction">
        <TextareaWithUploader
          v-model="replacementCa"
          class="w-full"
          :accept="CER_FILE_ACCEPTS"
          :placeholder="t('Base.certPlaceholder')"
        />
      </el-form-item>
      <p class="m-0 text-xs">{{ t('BasicConfig.replaceCaFileHelp') }}</p>
      <div class="mt-2 flex justify-end">
        <el-button plain :disabled="disabled" @click="cancelCaFileReplacement">
          {{ t('BasicConfig.cancelCaFileReplacement') }}
        </el-button>
      </div>
    </div>
    <div v-else-if="hasLoadError" class="flex flex-wrap items-center gap-2" role="alert">
      {{ t('BasicConfig.trustedCaLoadFailed') }}
      <el-button link type="primary" :disabled="mutating" @click="loadCertificates">
        {{ t('Base.refresh') }}
      </el-button>
    </div>
    <el-table
      v-else
      v-loading="isLoading"
      :data="certificates"
      :empty-text="t('BasicConfig.noTrustedCaCertificates')"
    >
      <el-table-column :label="t('BasicConfig.trustedCaSubject')">
        <template #default="{ row }: { row: TrustedCaCertificate }">
          <div class="font-medium [overflow-wrap:anywhere]">
            {{ row.subject ?? t('BasicConfig.trustedCaInvalidCertificate') }}
          </div>
          <div v-if="row.not_after" class="mt-1 text-xs">
            {{
              t('BasicConfig.trustedCaExpiresOn', {
                date: dayjs(row.not_after).format('YYYY-MM-DD'),
              })
            }}
          </div>
          <div
            v-else-if="row.subject === undefined"
            class="mt-1 font-mono text-xs [overflow-wrap:anywhere]"
          >
            {{ row.fingerprint }}
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="t('Base.operation')" :width="canManage ? 142 : 86" align="right">
        <template #default="{ row }: { row: TrustedCaCertificate }">
          <TableButton @click="openDetails(row)">{{ t('Base.detail') }}</TableButton>
          <TableButton v-if="canManage" :disabled="actionsDisabled" @click="handleDelete(row)">
            {{ t('Base.delete') }}
          </TableButton>
        </template>
      </el-table-column>
    </el-table>
  </section>

  <el-dialog
    v-model="isDetailsOpen"
    :title="t('BasicConfig.trustedCaDetails')"
    width="500px"
    class="!max-w-[calc(100vw_-_2rem)]"
    append-to-body
    destroy-on-close
  >
    <el-descriptions v-if="selectedCertificate" :column="1" class="[overflow-wrap:anywhere]">
      <el-descriptions-item :label="t('BasicConfig.trustedCaSubject')">
        {{ selectedCertificate.subject ?? t('BasicConfig.trustedCaInvalidCertificate') }}
      </el-descriptions-item>
      <el-descriptions-item
        v-if="selectedCertificate.issuer"
        :label="t('BasicConfig.trustedCaIssuer')"
      >
        {{ selectedCertificate.issuer }}
      </el-descriptions-item>
      <el-descriptions-item
        v-if="selectedCertificate.serial_number"
        :label="t('BasicConfig.trustedCaSerialNumber')"
      >
        <span class="font-mono">{{ selectedCertificate.serial_number }}</span>
      </el-descriptions-item>
      <el-descriptions-item
        v-if="selectedCertificate.not_before && selectedCertificate.not_after"
        :label="t('BasicConfig.trustedCaValidity')"
      >
        {{ dateFormat(selectedCertificate.not_before) }} –
        {{ dateFormat(selectedCertificate.not_after) }}
      </el-descriptions-item>
      <el-descriptions-item :label="t('BasicConfig.trustedCaFingerprint')">
        <div class="font-mono">{{ selectedCertificate.fingerprint }}</div>
        <el-button link type="primary" @click="copyText(selectedCertificate.fingerprint)">
          {{ t('BasicConfig.copyTrustedCaFingerprint') }}
        </el-button>
      </el-descriptions-item>
    </el-descriptions>
  </el-dialog>

  <el-dialog
    v-model="isAppendOpen"
    :title="t('BasicConfig.appendTrustedCa')"
    width="500px"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="!mutating"
    :show-close="!mutating"
    @open="ca = ''"
  >
    <el-form label-position="top" :disabled="mutating">
      <el-form-item :label="t('BasicConfig.trustedCaPem')" required>
        <TextareaWithUploader
          v-model="ca"
          class="w-full"
          :accept="CER_FILE_ACCEPTS"
          :placeholder="t('Base.certPlaceholder')"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <CancelButton :disabled="mutating" @click="isAppendOpen = false" />
      <el-button
        type="primary"
        :loading="mutating"
        :disabled="actionsDisabled || !ca.trim()"
        @click="handleAppend"
      >
        {{ t('Base.confirm') }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {
  appendGlobalTrustedCaCertificates,
  deleteGlobalCertBundle,
  deleteGlobalTrustedCaCertificate,
  getGlobalTrustedCaCertificates,
} from '@/api/tlsManagement'
import getErrorMessage from '@/common/getHTTPErrorMessage'
import HTTPErrorMessage from '@/common/HTTPErrorMessage'
import type { ReferencingConfigs } from '@/hooks/useCertBundle'
import { CertKind } from '@/types/enum'
import type { TrustedCaCertificate } from '@/types/typeAlias'
import { Delete, DocumentCopy } from '@element-plus/icons-vue'
import { isAxiosError } from 'axios'
import dayjs from 'dayjs'
import type { VNode } from 'vue'

const props = defineProps<{
  bundleName: string
  caFilePath?: string
  canManage?: boolean
  disabled?: boolean
  refreshCaFile: (total?: number) => Promise<void>
}>()
const emit = defineEmits<{
  'in-use': [configs: ReferencingConfigs]
}>()
const caFile = defineModel<string>('caFile')
const mutating = defineModel<boolean>('mutating', { required: true })

const { t } = useI18n()
const { copyText } = useCopy()
const { operationWarning } = useOperationConfirm()
const certificates = ref<TrustedCaCertificate[]>([])
const isLoading = ref(false)
const hasLoadError = ref(false)
const isAppendOpen = ref(false)
const ca = ref('')
const isReplacingCaFile = ref(false)
const caFileAction = computed(() =>
  t(props.caFilePath ? 'BasicConfig.replaceCaFile' : 'BasicConfig.uploadCaFile'),
)
const replacementCa = computed({
  get: () => (caFile.value === props.caFilePath ? '' : (caFile.value ?? '')),
  set: (value: string) => {
    caFile.value = value.trim() ? value : props.caFilePath
  },
})
const cancelCaFileReplacement = () => {
  caFile.value = props.caFilePath
  isReplacingCaFile.value = false
}

const actionsDisabled = computed(
  () =>
    !props.canManage ||
    props.disabled ||
    mutating.value ||
    isLoading.value ||
    isReplacingCaFile.value,
)

const selectedCertificate = ref<TrustedCaCertificate>()
const isDetailsOpen = ref(false)
const openDetails = (certificate: TrustedCaCertificate) => {
  selectedCertificate.value = certificate
  isDetailsOpen.value = true
}

const loadCertificates = async () => {
  isLoading.value = true
  hasLoadError.value = false
  try {
    certificates.value = await getGlobalTrustedCaCertificates(props.bundleName)
  } catch {
    hasLoadError.value = true
  } finally {
    isLoading.value = false
  }
}
onMounted(loadCertificates)

const refreshAfterChange = (total?: number) =>
  Promise.all([loadCertificates(), props.refreshCaFile(total)])

const handleAppend = async () => {
  if (actionsDisabled.value || !ca.value.trim()) {
    return
  }
  mutating.value = true
  try {
    const { added, total } = await appendGlobalTrustedCaCertificates(props.bundleName, {
      ca: ca.value,
    })
    isAppendOpen.value = false
    ElMessage.success(t('BasicConfig.appendTrustedCaResult', { added, total }))
    await refreshAfterChange(total)
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 500) {
      await refreshAfterChange()
    }
  } finally {
    mutating.value = false
  }
}

const handleDelete = async (certificate?: TrustedCaCertificate) => {
  const confirmMessage = certificate
    ? t(
        certificates.value.every((cert) => cert.fingerprint === certificate.fingerprint)
          ? 'BasicConfig.deleteLastTrustedCaConfirm'
          : 'BasicConfig.deleteTrustedCaConfirm',
        {
          subject: certificate.subject ?? t('BasicConfig.trustedCaInvalidCertificate'),
          fingerprint: certificate.fingerprint,
        },
      )
    : t('BasicConfig.deleteCaFileConfirm')
  try {
    await operationWarning(confirmMessage, {
      confirmButtonClass: 'confirm-danger',
    })
  } catch {
    return
  }
  if (actionsDisabled.value) {
    return
  }
  mutating.value = true
  try {
    let total = 0
    if (certificate) {
      const result = await deleteGlobalTrustedCaCertificate(
        props.bundleName,
        certificate.fingerprint,
      )
      total = result.total
    } else {
      await deleteGlobalCertBundle(props.bundleName, { kind: CertKind.CA })
    }
    ElMessage.success(t('Base.deleteSuccess'))
    await refreshAfterChange(total)
  } catch (error) {
    if (!isAxiosError<{ referencing_configs?: ReferencingConfigs }>(error) || !error.response) {
      return
    }
    const { status, data } = error.response
    if (status === 400) {
      if (data?.referencing_configs) {
        emit('in-use', data.referencing_configs)
      } else {
        HTTPErrorMessage(getErrorMessage(data, status) as VNode)
      }
    } else if (status === 404 || status === 500) {
      await refreshAfterChange()
    }
  } finally {
    mutating.value = false
  }
}
</script>
