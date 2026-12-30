<template>
  <div class="authz app-wrapper min-h-28" v-loading="isDataLoading">
    <Teleport v-if="isRules || isSources" to="#top-submenu-actions" defer>
      <el-button text :icon="Settings" @click="showSettingDrawer = true">
        {{ t('Auth.authzSetting') }}
      </el-button>
    </Teleport>
    <el-empty v-if="listLoadFailed" :description="t('Auth.authzSourcesLoadFailed')">
      <RefreshButton @click="initTableData" />
    </el-empty>
    <TipContainer v-else-if="isSources" type="info" :content="t('Auth.authzSourcesTip')" />
    <TipContainer v-else-if="isRules" type="info" :content="t('Auth.authzRulesTip')" />
    <template v-if="isRules && !isDataLoading && !listLoadFailed">
      <template v-if="builtinSource">
        <el-alert
          v-if="!builtinSource.enable"
          class="builtin-authz-status"
          :title="t('Auth.builtinAuthzDisabled')"
          :closable="false"
          type="warning"
          show-icon
        />
        <AuthzManager>
          <template #actions>
            <el-button @click="routeToDetail(builtinSource, 'settings')">
              {{ t('Auth.builtinAuthzSettings') }}
            </el-button>
          </template>
        </AuthzManager>
      </template>
      <el-empty v-else :description="t('Auth.builtinAuthzMissing')">
        <CreateButton
          @click="
            $router.push({ name: 'authorization-create', query: { preset: 'built-in-database' } })
          "
        >
          {{ t('Auth.createBuiltinAuthz') }}
        </CreateButton>
      </el-empty>
    </template>
    <div v-if="isSources && !listLoadFailed" class="section-header">
      <div class="justify-end gap-3">
        <NodeCache type="authz" />
        <CreateButton @click="$router.push({ name: 'authorization-create' })" />
      </div>
    </div>
    <el-table
      v-show="isSources && !listLoadFailed"
      ref="tableCom"
      class="auth-table table-with-draggable table-with-resource-icons"
      :data="authzList"
      row-key="type"
    >
      <el-table-column prop="type" :label="$t('Auth.dataSource')" min-width="70">
        <template #default="{ row }">
          <router-link :to="detailRoute(row)" class="first-column-with-icon-type">
            <img class="table-resource-icon" :src="row.img" />
            <span>{{ titleMap[row.type] }}</span>
          </router-link>
        </template>
      </el-table-column>
      <el-table-column prop="metrics" :label="$t('Base.status')">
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
            :table-data-len="authzList.length"
            :position="$index"
            @delete="handleDelete"
            @setting="routeToDetail"
            @move-up="moveAuthzUp($index)"
            @move-down="moveAuthzDown($index)"
            @move-to-top="moveAuthzToTop(row)"
            @move-to-bottom="moveAuthzToBottom(row)"
          >
            <TableButton
              v-if="row.type === 'built_in_database'"
              @click="routeToDetail(row, 'users')"
            >
              {{ $t('Auth.permissions') }}
            </TableButton>
          </table-dropdown>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <AuthzSettingDrawer v-model="showSettingDrawer" />
</template>

<script lang="ts">
export default {
  name: 'Authz',
}
</script>

<script lang="ts" setup>
import { deleteAuthz } from '@/api/auth'
import { AuthzSourceItem } from '@/types/auth'
import { ElMessageBox as MB } from 'element-plus'
import { Settings } from 'lucide-vue-next'
import AuthzManager from './components/AuthzManager.vue'
import TableDropdown from './components/TableDropdown.vue'
import AuthzSettingDrawer from './components/AuthzSettingDrawer.vue'
import NodeCache from './components/NodeCache.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const { titleMap } = useAuth()

const {
  isDataLoading,
  listLoadFailed,
  authzList,
  tableCom,
  getAuthzList,
  initTableData,
  updateAuthzItemMetrics,
  moveAuthzUp,
  moveAuthzDown,
  moveAuthzToTop,
  moveAuthzToBottom,
} = useAuthz()
const { toggleAuthStatus } = useToggleAuthStatus()

const showSettingDrawer = ref(false)
const builtinSource = computed(() =>
  authzList.value.find(({ type }) => type === 'built_in_database'),
)
const isRules = computed(() => route.name === 'authorization-rules')
const isSources = computed(() => route.name === 'authorization-sources')

const toggleEnable = async (row: AuthzItemInTable) => {
  try {
    await toggleAuthStatus(row, 'authz')
    row.enable = !row.enable
    updateAuthzItemMetrics(row)
  } catch (error) {
    //
  }
}

const handleSwitchStatus = (authn: AuthzItemInTable) => {
  return () => {
    return toggleEnable(authn)
  }
}

const handleDelete = async function ({ type }: AuthzSourceItem) {
  const confirmText = t('Auth.delAuthzConfirm', {
    additionalTip: type === 'built_in_database' ? t('Auth.deleteBuiltInTip') : '',
  })
  await MB.confirm(confirmText, {
    confirmButtonText: t('Base.confirm'),
    cancelButtonText: t('Base.cancel'),
    confirmButtonClass: 'confirm-danger',
    type: 'warning',
  })
  await deleteAuthz(type)
  getAuthzList()
}

const detailRoute = ({ type }: AuthzSourceItem, tab?: string) => ({
  name: 'authorizationDetail',
  params: { type },
  query: { tab, fromTab: isRules.value ? 'rules' : undefined },
})

const routeToDetail = (source: AuthzSourceItem, tab: string) => {
  router.push(detailRoute(source, tab))
}
</script>

<style lang="scss">
@use './style/authTable.scss';
</style>

<style lang="scss" scoped>
.builtin-authz-status {
  margin-bottom: 16px;
}
</style>
