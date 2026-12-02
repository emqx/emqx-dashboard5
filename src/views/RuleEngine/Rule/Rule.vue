<template>
  <div class="rule">
    <RuleFilterForm
      class="search-wrapper without-padding-top"
      :initial-value="filterParams"
      @search="searchRule"
    />
    <div class="app-wrapper">
      <div class="section-header">
        <div></div>
        <div>
          <RefreshButton @click="refreshTotalRuleListAndTable" />
          <NamespaceCreateButton class="ml-3" resource="rule" @create="createRule" />
        </div>
      </div>
      <el-table
        :data="ruleTable"
        row-key="id"
        v-loading="ruleLoading"
        @sort-change="handleSortChange"
      >
        <el-table-column :label="t('Base.tableNo')" width="64">
          <template #default="{ $index }">
            {{ $index + 1 }}
          </template>
        </el-table-column>
        <el-table-column
          label="ID"
          prop="id"
          sortable="custom"
          :min-width="152"
          show-overflow-tooltip
        >
          <template #default="{ row }">
            <router-link
              :to="{
                name: 'rule-detail',
                params: { id: row.id },
                query: getNsParams(row.namespace),
              }"
              class="table-data-without-break"
            >
              {{ row.id }}
            </router-link>
          </template>
        </el-table-column>
        <el-table-column :min-width="160" :label="tl('source')">
          <template #default="{ row }">
            <el-tooltip effect="dark" placement="top-start" popper-class="code-popper">
              <template #content>
                <el-scrollbar :max-height="260">
                  <CodeView lang="sql" :code="row.sql" :show-copy-btn="false" />
                </el-scrollbar>
              </template>
              <div class="inputs-container">
                <el-tag
                  class="input-item"
                  type="info"
                  v-for="(item, idx) in getDisplayFromList(row)"
                  :key="`${item}-${idx}`"
                >
                  {{ item }}
                </el-tag>
                <el-link
                  v-if="shouldShowFromToggle(row)"
                  class="from-toggle"
                  type="primary"
                  :underline="false"
                  @click.stop="toggleFromExpanded(row)"
                >
                  {{ isFromExpanded(row) ? t('Base.collapse') : t('Base.expandAll') }}
                  <span v-if="!isFromExpanded(row)"> ({{ getFromList(row).length }})</span>
                </el-link>
              </div>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="enable" :min-width="140" :label="$t('Base.isEnabled')" sortable>
          <template #default="{ row }">
            <OperationDisabledPopover
              :disabled-by-webhook="!judgeIsWebhookRule(row)"
              :name="row.id"
              :targetLabel="tl('rule')"
              :namespace="row.namespace"
              :operation="`${t('Base.enable')}${tl('or')}${t('Base.disable')}`"
            >
              <template #default="{ disabledOpByNsResource }">
                <el-switch
                  v-model="row.enable"
                  :disabled="
                    !$hasPermission('put') || judgeIsWebhookRule(row) || disabledOpByNsResource
                  "
                  @change="startOrStopRule(row)"
                />
              </template>
            </OperationDisabledPopover>
          </template>
        </el-table-column>
        <el-table-column
          v-if="isMultiTenancyEnabled && !isNamespaceUser"
          prop="namespace"
          :label="t('BasicConfig.namespace')"
          :min-width="108"
        />
        <el-table-column prop="description" :label="tl('note')" :min-width="150"></el-table-column>
        <el-table-column
          :label="tl('actionsCount')"
          prop="actions.length"
          sortable
          :min-width="140"
        >
          <template #default="{ row }">
            <div class="vertical-align-center">
              <span>{{ row.actions?.length }}</span>
              <RuleActionStatus :rule="row" />
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="last_modified_at"
          :min-width="168"
          :label="t('Base.lastModified')"
          sortable
        >
          <template #default="{ row }">
            {{ dateFormat(row.last_modified_at, '') }}
          </template>
        </el-table-column>
        <el-table-column :label="$t('Base.operation')" :min-width="168" align="right">
          <template #default="{ row }">
            <TableButton
              @click="
                $router.push({
                  name: 'rule-detail',
                  params: { id: row.id },
                  query: { tab: 'settings', ...getNsParams(row.namespace) },
                })
              "
            >
              {{ $t('Base.setting') }}
            </TableButton>
            <OperationDisabledPopover
              :disabled-by-webhook="!judgeIsWebhookRule(row)"
              :name="row.id"
              :targetLabel="tl('rule')"
              :namespace="row.namespace"
              :operation="tl('moreOperation')"
            >
              <template #default="{ disabledOpByNsResource }">
                <TableItemDropDown
                  :row-data="row"
                  :disabled="judgeIsWebhookRule(row) || disabledOpByNsResource"
                  @copy="copyRuleItem(row)"
                  @delete="deleteRule"
                />
              </template>
            </OperationDisabledPopover>
          </template>
        </el-table-column>
      </el-table>
      <div class="emq-table-footer">
        <commonPagination :meta-data="pageMeta" @load-page="getRulesList" />
      </div>
    </div>
  </div>
  <DeleteRuleConfirm v-model="showDeleteConfirm" :rule="currentRule" @submitted="handleDeleteSuc" />
</template>

<script lang="ts" setup>
import useMultiTenancyEnabled from '@/hooks/Config/useMultiTenancyEnabled'
import NamespaceCreateButton from '@/components/Namespace/NamespaceCreateButton.vue'
import { getRules } from '@/api/ruleengine'
import { FilterParamsForQueryRules, RuleItem } from '@/types/rule'
import { ElMessage as M } from 'element-plus'
import OperationDisabledPopover from '../components/OperationDisabledPopover.vue'
import TableItemDropDown from '../components/TableItemDropDown.vue'
import DeleteRuleConfirm from './components/DeleteRuleConfirm.vue'
import RuleActionStatus from './components/RuleActionStatus.vue'
import RuleFilterForm from './components/RuleFilterForm.vue'

const { t } = useI18n()
const router = useRouter()
const createRule = (namespace?: string) =>
  router.push({
    name: 'rule-create',
    query: getNsParams(namespace),
  })
const ruleTable: Ref<Array<RuleItem>> = ref([])
const ruleLoading: Ref<boolean> = ref(false)

const maxCollapsedFromItems = 5
const fromExpandedMap = ref<Record<string, boolean>>({})
const getFromList = ({ from = [] }: RuleItem): Array<string> => {
  if (Array.isArray(from)) {
    return from.reduce((arr: Array<string>, v) => {
      if (typeof v === 'string' && v.trim()) {
        arr.push(v.trim())
      }
      return arr
    }, [])
  }
  return []
}
const isFromExpanded = (row: RuleItem) => !!fromExpandedMap.value[row.id]
const shouldShowFromToggle = (row: RuleItem) => getFromList(row).length > maxCollapsedFromItems
const toggleFromExpanded = (row: RuleItem) => {
  fromExpandedMap.value[row.id] = !fromExpandedMap.value[row.id]
}
const getDisplayFromList = (row: RuleItem) => {
  const list = getFromList(row)
  if (!shouldShowFromToggle(row) || isFromExpanded(row)) {
    return list
  }
  return list.slice(0, maxCollapsedFromItems)
}

const store = useStore()
const isMultiTenancyEnabled = useMultiTenancyEnabled()
const isNamespaceUser = computed(() => store.getters.isNamespaceUser)
const { getNsParams } = useNsParams()

const { resetPageNum } = usePagination()
const { pageMeta, pageParams, initPageMeta, setPageMeta } = usePaginationWithHasNext()
const filterParams: Ref<FilterParamsForQueryRules> = ref({})
const { updateParams, checkParamsInQuery } = usePaginationRemember('rule-detail')

let sortFrom: { key: string; type: 'asc' | 'desc' } | undefined = undefined

const getParamsFormQuery = () => {
  const { pageParams, filterParams: f } = checkParamsInQuery()
  const { sortBy, sortType, ...rest } = f || {}
  if (sortBy && sortType) {
    sortFrom = {
      key: sortBy ?? sortFrom?.key ?? '',
      type: sortType ?? sortFrom?.type ?? 'desc',
    }
  }
  pageMeta.value = { ...pageMeta.value, ...pageParams }
  if (Object.keys(rest).length > 0) {
    filterParams.value = rest
  }
}
getParamsFormQuery()

const tl = (key: string, moduleName = 'RuleEngine') => t(`${moduleName}.${key}`)

const getOnePageRuleList = async (pageParams: { limit: number; page: number }) => {
  return getRules({ ...pageParams, ...filterParams.value })
}

let totalRuleList: Array<RuleItem> = []
const refreshTotalRuleListAndTable = async () => {
  try {
    ruleLoading.value = true
    totalRuleList = await getAllListData(getOnePageRuleList)
    setTotalData(totalRuleList)
    getRulesList()
  } catch (error) {
    //
  } finally {
    ruleLoading.value = false
  }
}

const refreshTable = (pageData: { page: number; limit: number }) => {
  pageMeta.value.page = pageData.page
  pageMeta.value.limit = pageData.limit
  getRulesList()
}

const handleSortChange = (p: { column: any; prop: string; order: any }) => {
  const { prop, order } = p
  sortFrom = prop ? { key: prop, type: order === 'descending' ? 'desc' : 'asc' } : undefined
  refreshTable({ page: 1, limit: pageMeta.value.limit })
}

const { setTotalData, getAPageData } = usePaging()
const getRulesList = async () => {
  ruleLoading.value = true
  try {
    const { data, meta } = getAPageData(pageParams.value, [], sortFrom)
    ruleTable.value = data
    setPageMeta(meta)
    updateParams({
      ...pageParams.value,
      ...filterParams.value,
      sortBy: sortFrom?.key,
      sortType: sortFrom?.type,
    })
  } catch (error) {
    ruleTable.value = []
    initPageMeta()
  } finally {
    ruleLoading.value = false
  }
}

const searchRule = (filterParamsData: FilterParamsForQueryRules) => {
  filterParams.value = filterParamsData
  pageMeta.value.page = 1
  refreshTotalRuleListAndTable()
}

const { updateRule } = useRuleItem()
const startOrStopRule = async (row: RuleItem) => {
  try {
    await updateRule(row.id, { enable: row.enable, namespace: row.namespace })
    M.success(t(row.enable ? 'Base.enableSuccess' : 'Base.disabledSuccess'))
  } catch (error) {
    console.error(error)
    row.enable = !row.enable
  }
}

const copyRuleItem = (rule: RuleItem) => {
  router.push({
    name: 'rule-create',
    query: { target: rule.id, action: 'copy', ...getNsParams(rule.namespace) },
  })
}

const { judgeIsWebhookRule } = useWebhookUtils()

const showDeleteConfirm = ref(false)
const currentRule = ref<undefined | RuleItem>(undefined)
const deleteRule = async (rule: RuleItem) => {
  const { id } = rule || {}
  if (!id) {
    return
  }
  if (judgeIsWebhookRule(rule)) {
    return
  }
  currentRule.value = rule
  showDeleteConfirm.value = true
}

const handleDeleteSuc = () => {
  pageMeta.value.page = resetPageNum(ruleTable.value, pageMeta.value.page)
  refreshTotalRuleListAndTable()
}

onMounted(async () => {
  await refreshTotalRuleListAndTable()
  getRulesList()
})
</script>

<style lang="scss" scoped>
.section-header {
  margin-top: 0;
}
.el-button-group {
  .el-button {
    &.el-button--default {
      border-color: var(--el-button-border-color);
      min-width: 90px;

      &.active {
        border-color: var(--el-color-primary);
        color: var(--el-color-primary);
        z-index: 1;
      }

      &:hover {
        color: unset;
      }
    }
  }
}
.inputs-container {
  display: flex;
  flex-direction: column;
  width: fit-content;
}
.from-toggle.el-link {
  margin-top: 8px;
  align-self: flex-start;
  font-size: 12px;
}
.input-item {
  height: 26px;
  max-width: 150px;

  :deep(.el-tag__content) {
    display: block;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    text-align: left;
  }
  &:not(:first-child) {
    margin-top: 8px;
  }
}
</style>

<style lang="scss">
.code-popper.el-popper {
  padding: 0;
  .code-view {
    margin: 0;
  }
  .hljs {
    padding: 12px;
  }
}
</style>
