<template>
  <div class="message-queue-page">
    <MQGuidance v-if="showPlaceholder" :enabled="isMQEnabled" @create="handleCreate" />
    <template v-else>
      <div class="app-wrapper">
        <div class="section-header">
          <div></div>
          <LinkButton :disabled="!$hasPermission('put')" :to="{ name: 'mqtt-queues' }">
            <Settings class="mr-2" />
            {{ t('Base.setting') }}
          </LinkButton>
          <RefreshButton
            :disabled="loading || !$hasPermission('get')"
            @click="loadMessageQueues(true)"
          />
          <CreateButton @click="handleCreate" />
        </div>

        <el-table
          v-loading="loading"
          :data="messageQueues"
          class="data-table"
          :default-sort="{ prop: 'name', order: 'ascending' }"
        >
          <el-table-column prop="name" :label="t('Base.name')">
            <template #default="{ row }">
              <div class="flex flex-wrap items-center gap-1">
                <span>{{ row.name }}</span>
                <el-tag v-if="row.deleted_at" size="small" type="info">
                  {{ t('Base.deleting') }}
                </el-tag>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="topic_filter" :label="tl('topicFilter')">
            <template #default="{ row }">
              <span class="topic-filter">{{ row.topic_filter }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="dispatch_strategy" :label="tl('dispatchStrategy')">
            <template #default="{ row }">
              {{ getDispatchStrategyLabel(row.dispatch_strategy) }}
            </template>
          </el-table-column>

          <el-table-column prop="is_lastvalue" :label="tl('isLastvalue')">
            <template #default="{ row }">
              {{ row.is_lastvalue ? t('Base.yes') : t('Base.no') }}
            </template>
          </el-table-column>

          <el-table-column prop="data_retention_period" :label="tl('dataRetentionPeriod')">
            <template #default="{ row }">
              <span>{{ getIntDurationStr(row.data_retention_period) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="t('Base.operation')" width="280" align="right">
            <template #default="{ row }">
              <TableButton
                :disabled="row.deleted_at || !$hasPermission('put')"
                @click="handleEdit(row)"
              >
                {{ t('Base.edit') }}
              </TableButton>
              <TableButton
                :disabled="row.deleted_at || !$hasPermission('delete')"
                @click="handlePurge(row)"
              >
                {{ tl('purgeMessages') }}
              </TableButton>
              <TableButton :disabled="!$hasPermission('delete')" @click="handleDelete(row)">
                {{ t('Base.delete') }}
              </TableButton>
            </template>
          </el-table-column>
        </el-table>
        <div class="emq-table-footer">
          <CommonMiniPagination
            :current-page="page"
            :hasnext="hasNext"
            :page-size="limit"
            :page-sizes="defaultPageSizeOpt"
            @size-change="handleSizeChange"
            @current-change="handlePageChange"
          />
        </div>
      </div>
    </template>

    <MessageQueueDialog
      v-model="isDialogShow"
      :queue="currentMessageQueue"
      @submitted="loadMessageQueues"
    />
    <PurgeQueueMessagesDialog v-model="isPurgeDialogOpen" :queue-name="queueNameToPurge" />
  </div>
</template>

<script setup lang="ts">
import { getMessageQueueConfigs } from '@/api/config'
import { deleteMessageQueue, getMessageQueues } from '@/api/messageQueue'
import { DEFAULT_PAGE_SIZE_OPT as defaultPageSizeOpt } from '@/common/constants'
import useMessageQueue from '@/hooks/MessageQueue/useMessageQueue'
import type { MessageQueueItem } from '@/types/typeAlias'
import { Settings } from 'lucide-vue-next'
import MessageQueueDialog from './components/MessageQueueDialog.vue'
import MQGuidance from './components/MQGuidance.vue'
import PurgeQueueMessagesDialog from './components/PurgeQueueMessagesDialog.vue'

const { t, tl } = useI18nTl('MessageQueue')

const isMQEnabled = ref(true)

const loading = ref(false)
const messageQueues = ref<MessageQueueItem[]>([])

const showPlaceholder = computed(() => !loading.value && (noData.value || !isMQEnabled.value))

const { page, limit, pageParams, hasNext, setCursor } = useCursorPagination()
const { getIntDurationStr } = useDurationStr()

const isDialogShow = ref(false)
const currentMessageQueue = ref<MessageQueueItem>()
const isPurgeDialogOpen = ref(false)
const queueNameToPurge = ref('')

const noData = computed(() => messageQueues.value.length === 0 && page.value === 1)

const { getQueueEnabledFromList } = useMessageQueue()
const loadMQEnabled = async () => {
  try {
    loading.value = true
    let { enable } = await getMessageQueueConfigs()
    if (enable === 'auto') {
      enable = await getQueueEnabledFromList()
    }
    isMQEnabled.value = enable
  } catch (error) {
    //
  } finally {
    loading.value = false
  }
}

const loadMessageQueues = async (resetIfEmpty = false): Promise<void> => {
  try {
    loading.value = true
    const { data = [], meta = {} } = await getMessageQueues(pageParams.value)
    if (resetIfEmpty && page.value !== 1 && data.length === 0) {
      ElMessage.warning(t('Clients.pageJumpTip'))
      page.value = 1
      await loadMessageQueues()
      return
    }
    messageQueues.value = data
    setCursor(page.value + 1, meta.cursor)
  } catch (error) {
    messageQueues.value = []
  } finally {
    loading.value = false
  }
}

const handlePageChange = (no: number) => {
  const isBack = no < page.value
  page.value = no
  loadMessageQueues(isBack)
}

const handleSizeChange = (size: number) => {
  limit.value = size
  handlePageChange(1)
}

const { getDispatchStrategyLabel } = useMessageQueue()

const handleCreate = () => {
  currentMessageQueue.value = undefined
  isDialogShow.value = true
}

const handleEdit = (messageQueue: MessageQueueItem) => {
  currentMessageQueue.value = messageQueue
  isDialogShow.value = true
}

const handlePurge = (messageQueue: MessageQueueItem) => {
  queueNameToPurge.value = messageQueue.name
  isPurgeDialogOpen.value = true
}

const { confirmDel } = useOperationConfirm()
const handleDelete = async (messageQueue: MessageQueueItem) => {
  const confirmText = tl('deleteTip', { name: messageQueue.name })
  await confirmDel(
    () => deleteMessageQueue(messageQueue.name),
    confirmText,
    t('Base.deleteRequested'),
  )
  await loadMessageQueues(true)
}

;(async () => {
  await loadMQEnabled()
  if (!isMQEnabled.value) {
    return
  }
  loadMessageQueues()
})()
</script>
