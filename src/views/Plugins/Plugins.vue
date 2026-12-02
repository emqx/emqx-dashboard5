<template>
  <div class="plugins app-wrapper">
    <div class="section-header">
      <div class="filters">
        <el-input :placeholder="$t('Plugins.searchPlaceholder')" v-model="keyForSearch" />
        <el-radio-group v-model="filterStatus">
          <el-radio-button v-for="{ label, value } in statusOptions" :key="value" :value="value">
            {{ label }}
            ({{ statusCounter[value as keyof typeof statusCounter] }})
          </el-radio-button>
        </el-radio-group>
      </div>
      <div class="plugin-actions">
        <el-button
          plain
          :disabled="!hasPermission('delete')"
          @click="isManualUninstallDialogVisible = true"
        >
          {{ tl('uninstallByName') }}
        </el-button>
        <CreateButton @click="goInstall">
          {{ t('components.plugin-install') }}
        </CreateButton>
      </div>
    </div>
    <el-table
      :data="pluginListToShow"
      v-loading="isTableLoading"
      ref="tableCom"
      row-key="name"
      class="table-with-draggable"
      :row-class-name="({ row }) => (isPinnedPlugin(row) ? 'plugin-pinned' : '')"
    >
      <el-table-column :label="tl('name')" min-width="380">
        <template #default="{ row }">
          <!-- <i class="icon icon-plugin"></i> -->
          <div class="plugin-info-hd">
            <router-link :to="detailLink(row)">{{ row.name }}</router-link>
            <div class="vertical-align-center">
              <span class="version-info">{{ row.rel_vsn }}</span>
              <PluginPinnedBadge :plugin-data="row" />
              <el-tag v-if="isPluginInConsistent(row)" size="small" type="warning" effect="light">
                {{ t('Plugins.inConsistent') }}
              </el-tag>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="tl('author')" min-width="200">
        <template #default="{ row }">{{ getPluginAuthorString(row) }}</template>
      </el-table-column>
      <el-table-column :label="tl('status')" min-width="160">
        <template #default="{ row }">
          <PluginItemStatus :plugin-data="row" />
        </template>
      </el-table-column>
      <el-table-column :label="tl('healthStatus')" min-width="160">
        <template #default="{ row }">
          <template v-if="row.health_status">
            <StatusDetailsOfEachNode :status-data="getHealthStatusData(row)">
              <span class="text-status" :class="getHealthStatusData(row).statusClass">
                {{ getHealthStatusData(row).statusLabel }}
              </span>
              <template #extra-content v-if="needShowStatusReason(row)">
                <p class="reason-title">{{ t('RuleEngine.statusReason') }}</p>
                <p class="reason-content">{{ row.health_status.message }}</p>
              </template>
            </StatusDetailsOfEachNode>
          </template>
        </template>
      </el-table-column>
      <el-table-column prop="oper" :label="$t('Base.operation')" min-width="272" align="right">
        <template #default="{ row, $index }">
          <TableButton
            v-if="pluginTotalStatus(row) === PluginStatus.Running"
            :disabled="isPinnedPlugin(row) || !$hasPermission('put')"
            @click="handleDisable(row)"
          >
            {{ tl('stop') }}
          </TableButton>
          <TableButton
            :disabled="isPinnedPlugin(row) || !$hasPermission('put')"
            v-else-if="pluginTotalStatus(row) === PluginStatus.Stopped"
            @click="handleEnable(row)"
          >
            {{ tl('start') }}
          </TableButton>
          <TableButton
            v-if="isPluginInConsistent(row)"
            :disabled="!$hasPermission('post')"
            @click="showSyncPluginVersionDialog(row)"
          >
            {{ tl('syncToNodes') }}
          </TableButton>
          <TableItemDropdown
            :row-data="row"
            :filtered="isTableFiltered"
            :table-len="pluginListToShow.length"
            :row-index="$index"
            @move-up="moveUp($index)"
            @move-down="moveDown($index)"
            @move-to-top="moveToTop"
            @move-to-bottom="moveToBottom"
            @uninstall="handleUninstall"
          />
        </template>
      </el-table-column>
    </el-table>
  </div>
  <SyncPluginVersionDialog
    v-model="isSyncPluginVersionDialogVisible"
    :plugin-info="currentPluginInfo"
    :plugin-node-version-info="pluginNodeVersionInfo"
    @submitted="queryListData"
  />
  <el-dialog
    v-model="isManualUninstallDialogVisible"
    class="common-dialog"
    :title="tl('uninstallByName')"
    :width="520"
    destroy-on-close
    :close-on-click-modal="!isManualUninstallPending"
    :close-on-press-escape="!isManualUninstallPending"
    :show-close="!isManualUninstallPending"
    @closed="resetManualUninstallForm"
  >
    <p>{{ tl('manualUninstallHint') }}</p>
    <el-form
      ref="manualUninstallFormRef"
      :model="manualUninstallForm"
      :rules="manualUninstallRules"
      label-position="top"
      @submit.prevent="handleManualUninstall"
    >
      <el-form-item prop="name" :label="tl('name')">
        <el-input
          v-model.trim="manualUninstallForm.name"
          :aria-label="tl('name')"
          :disabled="isManualUninstallPending"
        />
      </el-form-item>
      <el-form-item prop="version" :label="tl('version')">
        <el-input
          v-model.trim="manualUninstallForm.version"
          :aria-label="tl('version')"
          :disabled="isManualUninstallPending"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button
        :disabled="isManualUninstallPending"
        @click="isManualUninstallDialogVisible = false"
      >
        {{ t('Base.cancel') }}
      </el-button>
      <el-button
        type="danger"
        plain
        :disabled="!hasPermission('delete')"
        :loading="isManualUninstallPending"
        @click="handleManualUninstall"
      >
        {{ tl('uninstall') }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { queryPlugins, uninstallPlugin } from '@/api/plugins'
import { usePerms } from '@/plugins/permissionsPlugin'
import { NodeStatusClass, PluginStatus } from '@/types/enum'
import { PluginItem } from '@/types/plugin'
import type { PluginHealthStatusValueType } from '@/types/typeAlias'
import { PluginsHealthStatusVal } from '@/types/typeAlias'
import { SortableEvent } from 'sortablejs'
import type { FormInstance, FormRules } from 'element-plus'
import PluginItemStatus from './components/PluginItemStatus.vue'
import PluginPinnedBadge from './components/PluginPinnedBadge.vue'
import SyncPluginVersionDialog from './components/SyncPluginVersionDialog.vue'
import TableItemDropdown from './components/TableItemDropdown.vue'

const router = useRouter()
const { t } = useI18n()
const { hasPermission } = usePerms()
const tl = (key: string, moduleName = 'Plugins') => {
  return t(`${moduleName}.${key}`)
}
const VALUE_FOR_NOT_FILTER = 'all'
const statusOptions = [
  {
    label: tl('all', 'Base'),
    value: VALUE_FOR_NOT_FILTER,
  },
  {
    label: tl('active'),
    value: PluginStatus.Running,
  },
  {
    label: tl('inactive'),
    value: PluginStatus.Stopped,
  },
]
const filterStatus = ref(VALUE_FOR_NOT_FILTER)
const keyForSearch = ref('')

type PluginVersionMap = Map<string, Array<{ version: string; nodes: string[] }>>
const pluginVersionMap = ref<PluginVersionMap>(new Map())

const isTableLoading = ref(false)

const {
  isPinnedPlugin,
  disablePlugin,
  enablePlugin,
  uninstall,
  getPluginAuthorString,
  getTheWorstStatus,
  pluginTotalStatus,
  movePluginToTop,
  movePluginToBottom,
  movePluginBeforeAnotherPlugin,
  movePluginAfterAnotherPlugin,
} = usePluginItem()
const { totalData, setTotalData, getAPageData } = usePaging()

const isTableFiltered = computed(
  () => !!(filterStatus.value !== VALUE_FOR_NOT_FILTER || keyForSearch.value),
)

/**
 * Filtered by the search
 */
const pluginsListAfterSearch: ComputedRef<Array<PluginItem>> = computed(() => {
  const filters: Array<DataFilterItem> = [{ key: 'name', value: keyForSearch.value }]
  const { data } = getAPageData({ page: 1, limit: totalData.value.length }, filters)
  return data
})

/**
 * Filtered by search and status selection
 */
const pluginListToShow = computed(() => {
  if (filterStatus.value === VALUE_FOR_NOT_FILTER) {
    return pluginsListAfterSearch.value
  }
  return pluginsListAfterSearch.value.filter(
    (item) => getTheWorstStatus(item) === filterStatus.value,
  )
})

const statusCounter = computed(() => {
  return {
    [VALUE_FOR_NOT_FILTER]: pluginsListAfterSearch.value.length,
    [PluginStatus.Running]: pluginsListAfterSearch.value.filter(
      (item) => getTheWorstStatus(item) === PluginStatus.Running,
    ).length,
    [PluginStatus.Stopped]: pluginsListAfterSearch.value.filter(
      (item) => getTheWorstStatus(item) === PluginStatus.Stopped,
    ).length,
  }
})

const isHealthStatusOk = (status: PluginHealthStatusValueType) =>
  status === PluginsHealthStatusVal.ok
const getStatusLabelNClass = (status: PluginHealthStatusValueType) => {
  const isHealth = isHealthStatusOk(status)
  return {
    statusLabel: isHealth ? tl('ok') : tl('error'),
    statusClass: isHealth ? NodeStatusClass.Success : NodeStatusClass.Danger,
  }
}
const getHealthStatusNodeDetail = (row: PluginItem) => {
  const { running_status } = row
  return running_status.map(({ node, health_status }) => {
    return { node, ...getStatusLabelNClass(health_status.status) }
  })
}
const getHealthStatusData = (row: PluginItem) => {
  return {
    ...getStatusLabelNClass(row.health_status.status),
    details: getHealthStatusNodeDetail(row),
  }
}
const needShowStatusReason = (row: PluginItem) => {
  return !isHealthStatusOk(row.health_status.status)
}

const goInstall = () => {
  router.push({ name: 'plugin-install' })
}

const getPluginVersionInfoItem = ({ rel_vsn, running_status }: PluginItem) => ({
  version: rel_vsn,
  nodes: running_status.map(({ node }) => node),
})
const generatePluginVersionMap = (plugins: Array<PluginItem>) => {
  const map: PluginVersionMap = new Map()
  plugins.forEach((plugin) => {
    if (map.has(plugin.name)) {
      map.get(plugin.name)?.push(getPluginVersionInfoItem(plugin))
    } else {
      map.set(plugin.name, [getPluginVersionInfoItem(plugin)])
    }
  })
  return map
}

const isPluginInConsistent = (plugin: PluginItem) => {
  const versions = pluginVersionMap.value.get(plugin.name)
  return versions?.length && versions?.length > 1
}

const emptyTotalData = () => {
  setTotalData([])
}

const queryListData = async () => {
  try {
    isTableLoading.value = true
    const data = await queryPlugins()
    pluginVersionMap.value = generatePluginVersionMap(data)
    setTotalData(data)
    await nextTick()
    initSortable()
  } catch (error) {
    console.error(error)
  } finally {
    isTableLoading.value = false
  }
}

const currentPluginInfo = ref<{ name: string; version: string }>({ name: '', version: '' })
const isSyncPluginVersionDialogVisible = ref(false)
const pluginNodeVersionInfo = ref<Array<{ version: string; nodes: string[] }>>([])
const showSyncPluginVersionDialog = (plugin: PluginItem) => {
  const { name, rel_vsn } = plugin
  currentPluginInfo.value = { name: name, version: rel_vsn }
  pluginNodeVersionInfo.value = pluginVersionMap.value.get(name) || []
  isSyncPluginVersionDialogVisible.value = true
}

const moveUp = (index: number) => handleDragEvent(index - 1, index, pluginListToShow.value)
const moveDown = (index: number) => handleDragEvent(index + 1, index, pluginListToShow.value)

const moveToTop = async (plugin: PluginItem) => {
  try {
    await movePluginToTop(plugin)
  } catch (error) {
    console.error(error)
  } finally {
    queryListData()
  }
}

const moveToBottom = async (plugin: PluginItem) => {
  try {
    await movePluginToBottom(plugin)
  } catch (error) {
    console.error(error)
  } finally {
    queryListData()
  }
}

const { handleDragEvent } = useMove(
  {
    moveToBottom: movePluginToBottom,
    moveToTop: movePluginToTop,
    moveBeforeAnotherTarget: movePluginBeforeAnotherPlugin,
    moveAfterAnotherTarget: movePluginAfterAnotherPlugin,
  },
  emptyTotalData,
  queryListData,
)

const handleOrderChanged = async (evt: SortableEvent) => {
  const { newIndex, oldIndex } = evt
  if (newIndex === undefined || oldIndex === undefined) {
    return
  }
  if (isPinnedPlugin(pluginListToShow.value[oldIndex])) {
    await queryListData()
    return
  }
  handleDragEvent(newIndex, oldIndex, pluginListToShow.value, isTableFiltered.value)
}
const { tableCom, initSortable } = useSortableTable(handleOrderChanged, {
  filter: '.plugin-pinned',
  preventOnFilter: false,
})

const detailLink = ({ name, rel_vsn }: PluginItem) => ({
  name: 'plugin-detail',
  params: {
    pluginName: name,
    pluginVersion: rel_vsn,
  },
})

const handleEnable = async (plugin: PluginItem) => {
  try {
    await enablePlugin(plugin)
    queryListData()
  } catch (error) {
    console.error(error)
  }
}

const handleDisable = async (plugin: PluginItem) => {
  try {
    await disablePlugin(plugin)
    queryListData()
  } catch (error) {
    console.error(error)
  }
}

const handleUninstall = async (plugin: PluginItem) => {
  try {
    await uninstall(plugin)
    queryListData()
  } catch (error) {
    console.error(error)
  }
}

const manualUninstallForm = ref({ name: '', version: '' })
const manualUninstallFormRef = ref<FormInstance>()
const { createRequiredRule } = useFormRules()
const manualUninstallRules: FormRules = {
  name: createRequiredRule(tl('name')).map((rule) => ({ ...rule, whitespace: true })),
  version: createRequiredRule(tl('version')).map((rule) => ({ ...rule, whitespace: true })),
}
const isManualUninstallDialogVisible = ref(false)
const isManualUninstallPending = ref(false)
const resetManualUninstallForm = () => {
  manualUninstallForm.value = { name: '', version: '' }
  manualUninstallFormRef.value?.clearValidate()
}
const handleManualUninstall = async () => {
  if (!manualUninstallFormRef.value || !hasPermission('delete') || isManualUninstallPending.value) {
    return
  }
  isManualUninstallPending.value = true
  try {
    const valid = await manualUninstallFormRef.value.validate()
    if (!valid) {
      return
    }
    const { name, version } = manualUninstallForm.value
    const nameVsn = `${name}-${version}`
    const knownPlugin = totalData.value.find(
      (plugin: PluginItem) => `${plugin.name}-${plugin.rel_vsn}` === nameVsn,
    )
    if (knownPlugin && isPinnedPlugin(knownPlugin)) {
      ElMessage.warning(t('Plugins.pinnedPluginHint', { nameVsn }))
      return
    }
    await ElMessageBox.confirm(t('Plugins.manualUninstallConfirm', { name, version }))
    if (!hasPermission('delete')) {
      return
    }
    await uninstallPlugin(nameVsn)
    ElMessage.success(tl('uninstalledSuccessfully'))
    isManualUninstallDialogVisible.value = false
    await queryListData()
  } catch (error) {
    if (error !== 'cancel' && error !== 'close') {
      console.error(error)
    }
  } finally {
    isManualUninstallPending.value = false
  }
}

queryListData()
</script>

<style lang="scss">
.plugins {
  .plugin-actions {
    display: flex;
    align-items: center;
  }
  .filters {
    .el-input,
    .el-radio-group {
      vertical-align: top;
    }
    .el-input {
      width: 300px;
      margin-right: 24px;
    }
    .el-radio-group {
      display: inline-block;
    }
  }
  .icon-plugin {
    display: inline-block;
    vertical-align: top;
    width: 32px;
    height: 32px;
    margin-right: 10px;
    background-color: #f4f6fb;
  }
  .plugin-info-hd {
    position: relative;
    display: inline-block;
    vertical-align: top;

    a {
      display: block;
      line-height: 18px;
      margin-bottom: 4px;
    }
    .version-info {
      margin-right: 8px;
      font-size: 12px;
      line-height: 16px;
      color: var(--color-text-secondary);
    }
  }
}
</style>
