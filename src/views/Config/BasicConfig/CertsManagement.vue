<template>
  <div class="tls-management">
    <div class="app-wrapper">
      <div class="section-header">
        <div>
          <NamespaceSelect
            v-if="isMultiTenancyEnabled"
            v-model="namespace"
            :clearable="false"
            :global="{ enable: true, value: GLOBAL_NAMESPACE_VALUE }"
            @change="getCertBundleList"
          />
        </div>
        <div>
          <el-button
            v-if="hasGlobalSystemPermission"
            :disabled="!$hasPermission('post')"
            :loading="isCleaningPemCache"
            @click="openPemCacheDialog"
          >
            {{ t('BasicConfig.cleanPemCache') }}
          </el-button>
          <CreateButton @click="createBundle" />
        </div>
      </div>
      <el-table :data="certBundleList" v-loading.lock="isLoading">
        <el-table-column prop="name" :label="t('Base.name')">
          <template #default="{ row }">
            <el-button link type="primary" @click="editBundle(row.name)">
              {{ row.name }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column :label="t('Base.operation')" width="180" align="right">
          <template #default="{ row }">
            <TableButton :disabled="!$hasPermission('delete')" @click="editBundle(row.name)">
              {{ t('Base.edit') }}
            </TableButton>
            <TableButton :disabled="!$hasPermission('delete')" @click="handleDelete(row)">
              {{ t('Base.delete') }}
            </TableButton>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
  <el-dialog
    v-model="isPemCacheDialogShow"
    :title="t('BasicConfig.cleanPemCache')"
    width="500px"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="!isCleaningPemCache"
    :show-close="!isCleaningPemCache"
  >
    <TipContainer :content="t('BasicConfig.cleanPemCacheConfirm')" />
    <template #footer>
      <CancelButton :disabled="isCleaningPemCache" @click="isPemCacheDialogShow = false" />
      <el-button
        type="primary"
        :loading="isCleaningPemCache"
        :disabled="!hasGlobalSystemPermission || !$hasPermission('post')"
        @click="handleCleanPemCache"
      >
        {{ t('Base.confirm') }}
      </el-button>
    </template>
  </el-dialog>
  <CertBundleDrawer
    v-model="isDrawerShow"
    :bundle-name="currentBundleName"
    :namespace="selectedNamespace"
    :global-only="!isMultiTenancyEnabled"
    :can-manage-trusted-cas="hasGlobalSystemPermission"
    @submit="handleSubmit"
  />
  <CertBundleInUseDialog v-model="isInUseDialogShow" :referencing-configs="referencingConfigs" />
</template>

<script setup lang="ts">
import { GLOBAL_NAMESPACE_VALUE, type NamespaceSelection } from '@/common/constants'
import getErrorMessage from '@/common/getHTTPErrorMessage'
import HTTPErrorMessage from '@/common/HTTPErrorMessage'
import CertBundleDrawer from '@/components/TLSConfig/CertBundleDrawer.vue'
import CertBundleInUseDialog, {
  type ReferencingConfigs,
} from '@/components/TLSConfig/CertBundleInUseDialog.vue'
import useMultiTenancyEnabled from '@/hooks/Config/useMultiTenancyEnabled'
import useGlobalSystemPermission from '@/hooks/useGlobalSystemPermission'
import { CertBundleOut, ManagedCerts } from '@/types/typeAlias'
import { cleanPemCache } from '@/api/tlsManagement'

const { t } = useI18n()
const isMultiTenancyEnabled = useMultiTenancyEnabled()
const { hasGlobalSystemPermission, refreshPermissions } = useGlobalSystemPermission()
onMounted(refreshPermissions)

const isCleaningPemCache = ref(false)
const isPemCacheDialogShow = ref(false)
const openPemCacheDialog = () => {
  if (hasGlobalSystemPermission.value && !isCleaningPemCache.value) {
    isPemCacheDialogShow.value = true
  }
}

const handleCleanPemCache = async () => {
  if (!hasGlobalSystemPermission.value || isCleaningPemCache.value) {
    return
  }
  isCleaningPemCache.value = true
  try {
    await cleanPemCache()
    isPemCacheDialogShow.value = false
    ElMessage.success(t('BasicConfig.cleanPemCacheSuccess'))
  } catch {
    // Errors are displayed by the HTTP client.
  } finally {
    isCleaningPemCache.value = false
  }
}

const isLoading = ref(false)

const namespace = ref<NamespaceSelection>(GLOBAL_NAMESPACE_VALUE)
const selectedNamespace = computed(() =>
  namespace.value === GLOBAL_NAMESPACE_VALUE ? undefined : namespace.value,
)

const isDrawerShow = ref(false)
const currentBundleName = ref<string>('')

const createBundle = () => {
  currentBundleName.value = ''
  isDrawerShow.value = true
}

const editBundle = (name: string) => {
  currentBundleName.value = name
  isDrawerShow.value = true
}

const certBundleList = ref<CertBundleOut[]>([])
const { getCertBundleList: requestCertBundleList, deleteCertBundle } = useCertBundle()
const getCertBundleList = async () => {
  const requestedNamespace = selectedNamespace.value
  certBundleList.value = []
  try {
    isLoading.value = true
    const bundles = await requestCertBundleList(requestedNamespace)
    if (requestedNamespace === selectedNamespace.value) {
      certBundleList.value = bundles
    }
  } catch {
    // Errors are displayed by the HTTP client.
  } finally {
    if (requestedNamespace === selectedNamespace.value) {
      isLoading.value = false
    }
  }
}

const handleSubmit = async ({ namespace: ns }: ManagedCerts) => {
  namespace.value = ns ?? GLOBAL_NAMESPACE_VALUE
  getCertBundleList()
}

const isInUseDialogShow = ref(false)
const referencingConfigs = ref<ReferencingConfigs>({})

const { confirmDel } = useOperationConfirm()
const handleDelete = async (row: CertBundleOut) => {
  const { name } = row
  if (!name) {
    return
  }
  try {
    await confirmDel(() => deleteCertBundle(name, selectedNamespace.value))
    getCertBundleList()
  } catch (error: any) {
    const refConfigs = error?.response?.data?.referencing_configs
    if (refConfigs) {
      referencingConfigs.value = refConfigs
      isInUseDialogShow.value = true
    } else if (error.response?.status === 400) {
      HTTPErrorMessage(getErrorMessage(error.response.data, error.response.status) as VNode)
    }
  }
}

getCertBundleList()
</script>

<style lang="scss">
.tls-management {
  .section-header {
    .el-select {
      width: 33.3%;
      font-weight: normal;
    }
  }
}
</style>
