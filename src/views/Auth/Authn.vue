<template>
  <div class="authn app-wrapper" v-loading="isListLoading">
    <Teleport v-if="isCredentials || isAuthenticators" to="#top-submenu-actions" defer>
      <NodeCache ref="nodeCache" type="authn" />
    </Teleport>
    <el-empty v-if="listLoadFailed" :description="t('Auth.authenticatorLoadFailed')">
      <RefreshButton @click="initTableData" />
    </el-empty>
    <TipContainer v-else-if="isCredentials" type="info" :content="t('Auth.credentialsTip')" />
    <TipContainer v-else-if="isAuthenticators" type="info" :content="t('Auth.authenticatorsTip')" />
    <template v-if="isCredentials && !isListLoading && !listLoadFailed">
      <template v-if="builtinPassword">
        <el-alert
          v-if="!builtinPassword.enable"
          class="builtin-password-status"
          :title="t('Auth.builtinPasswordDisabled')"
          :closable="false"
          type="warning"
          show-icon
        />
        <AuthnManager
          :field="builtinPassword.user_id_type === 'clientid' ? 'clientid' : 'username'"
          :authenticator-id="builtinPassword.id"
          :mechanism="builtinPassword.mechanism"
          :autogenerate-password="resolveBuiltinPasswordMode(builtinPassword)"
          credentials-view
        >
          <template #actions>
            <el-button @click="routeToDetail(builtinPassword, 'settings')">
              {{ t('Auth.builtinPasswordSettings') }}
            </el-button>
          </template>
        </AuthnManager>
      </template>
      <el-empty v-else :description="t('Auth.builtinPasswordMissing')">
        <CreateButton
          @click="
            $router.push({
              name: 'authentication-create',
              query: { preset: 'builtin-password' },
            })
          "
        >
          {{ t('Auth.createBuiltinPassword') }}
        </CreateButton>
      </el-empty>
    </template>
    <div v-if="isAuthenticators && !listLoadFailed" class="section-header">
      <div class="authenticator-actions">
        <el-button @click="nodeCache?.openNodeCacheStatus()">
          {{ t('Auth.nodeCacheStatus') }}
        </el-button>
        <CreateButton @click="$router.push({ name: 'authentication-create' })" />
      </div>
    </div>
    <el-table
      v-show="isAuthenticators && !listLoadFailed"
      ref="tableCom"
      class="auth-table table-with-draggable table-with-resource-icons"
      :data="authnList"
      row-key="id"
    >
      <el-table-column prop="backend" :label="$t('Auth.mechanismAndBackend')" min-width="80">
        <template #default="{ row }">
          <router-link :to="detailRoute(row)" class="first-column-with-icon-type">
            <img class="table-resource-icon" :src="row.img" />
            <div class="name-type-block">
              <span class="name-data">{{ getAuthnItemBackendForShow(row) }}</span>
              <span class="type-data">{{ getLabelByValue(row.mechanism) }}</span>
            </div>
          </router-link>
        </template>
      </el-table-column>
      <el-table-column prop="metrics" :label="$t('Auth.status')">
        <template #default="{ row }">
          <CommonItemStatus :metrics="row.metrics" />
        </template>
      </el-table-column>
      <el-table-column prop="enable" :label="$t('Base.isEnabled')">
        <template #default="{ row }">
          <el-switch
            v-model="row.enable"
            :disabled="!$hasPermission('put')"
            :before-change="handleSwitchStatus(row)"
          />
        </template>
      </el-table-column>
      <el-table-column prop="oper" :label="$t('Base.operation')" min-width="120" align="right">
        <template #default="{ row, $index }">
          <table-dropdown
            :row-data="row"
            :table-data-len="authnList.length"
            :position="findIndex(row)"
            @delete="handleDelete"
            @setting="routeToDetail"
            @move-up="moveAuthnUp($index)"
            @move-down="moveAuthnDown($index)"
            @move-to-top="moveAuthnToTop(row)"
            @move-to-bottom="moveAuthnToBottom(row)"
          >
            <TableButton
              v-if="row.backend === 'built_in_database'"
              @click="routeToDetail(row, 'users')"
            >
              {{ $t('Auth.users') }}
            </TableButton>
          </table-dropdown>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script lang="ts">
export default {
  name: 'Authn',
}
</script>

<script lang="ts" setup>
import { deleteAuthn } from '@/api/auth'
import { resolveBuiltinPasswordMode } from '@/common/authnBuiltinPassword'
import { AuthnItem } from '@/types/auth'
import { ElMessageBox as MB } from 'element-plus'
import AuthnManager from './components/AuthnManager.vue'
import TableDropdown from './components/TableDropdown.vue'
import NodeCache from './components/NodeCache.vue'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const nodeCache = useTemplateRef<InstanceType<typeof NodeCache>>('nodeCache')
const {
  isListLoading,
  listLoadFailed,
  authnList,
  tableCom,
  getAuthnItemBackendForShow,
  getAuthnList,
  initTableData,
  updateAuthnItemMetrics,
  moveAuthnUp,
  moveAuthnDown,
  moveAuthnToTop,
  moveAuthnToBottom,
} = useAuthn()
const { getLabelByValue } = useAuthnMechanismType()
const { toggleAuthStatus } = useToggleAuthStatus()

const builtinPassword = computed(() =>
  authnList.value.find(
    ({ mechanism, backend }) => mechanism === 'password_based' && backend === 'built_in_database',
  ),
)
const isCredentials = computed(() => route.name === 'authentication-credentials')
const isAuthenticators = computed(() => route.name === 'authentication-authenticators')

watchEffect(() => {
  if (route.name !== 'authentication' || isListLoading.value || listLoadFailed.value) {
    return
  }
  const name =
    !builtinPassword.value?.enable && authnList.value.some(({ enable }) => enable)
      ? 'authentication-authenticators'
      : 'authentication-credentials'
  router.replace({ name })
})

const toggleEnable = async (row: AuthnItemInTable) => {
  try {
    await toggleAuthStatus(row, 'authn')
    row.enable = !row.enable

    await updateAuthnItemMetrics(row)
  } catch (error) {
    //
  }
}

const handleSwitchStatus = (authn: AuthnItemInTable) => {
  return () => {
    return toggleEnable(authn)
  }
}

const handleDelete = async function ({ id, backend }: AuthnItem) {
  try {
    const confirmText = t('Auth.delAuthnConfirm', {
      additionalTip: backend === 'built_in_database' ? t('Auth.deleteBuiltInTip') : '',
    })
    await MB.confirm(confirmText, {
      confirmButtonText: t('Base.confirm'),
      cancelButtonText: t('Base.cancel'),
      confirmButtonClass: 'confirm-danger',
      type: 'warning',
    })
    await deleteAuthn(id)
    getAuthnList()
  } catch (error) {
    //
  }
}

const detailRoute = ({ id }: AuthnItem, tab?: string) => ({
  name: 'authenticationDetail',
  params: { id },
  query: { tab, fromTab: isCredentials.value ? 'credentials' : 'authenticators' },
})

const routeToDetail = (authenticator: AuthnItem, tab: string) => {
  router.push(detailRoute(authenticator, tab))
}

const findIndex = (row: AuthnItem) => {
  return authnList.value.findIndex((item) => {
    const id = `${item.mechanism}_${item.backend}`
    return id === `${row.mechanism}_${row.backend}`
  })
}
</script>

<style lang="scss">
@use './style/authTable.scss';
</style>

<style lang="scss" scoped>
.authn {
  min-height: 112px;
}
.authenticator-actions {
  justify-content: flex-end;
}
.builtin-password-status {
  margin-bottom: 16px;
}
</style>
