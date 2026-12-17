<template>
  <div class="message-guidance">
    <div class="guidance-content">
      <div class="guidance-text">
        <h2 class="guidance-title">{{ tl('createFirstMQTitle') }}</h2>
        <div class="guidance-description">
          <p>{{ tl('mqGuidance1') }}</p>
          <p>{{ tl('mqGuidance2') }}</p>
          <template v-if="!enabled">
            <p class="disabled-tip">{{ tl('mqDisabledTip') }}</p>
            <LinkButton
              :icon="Setting"
              :disabled="!$hasPermission('put')"
              :to="{ name: 'mqtt-queues' }"
            >
              {{ t('Base.setting') }}
            </LinkButton>
          </template>
        </div>
        <el-button
          v-if="enabled"
          type="primary"
          :disabled="!$hasPermission('post')"
          @click="handleCreateMQ"
        >
          {{ tl('createMQQueue') }}
        </el-button>
      </div>
      <img
        class="illustration-placeholder"
        :src="
          theme === 'dark'
            ? getImg('img/mq_placeholder_dark.png')
            : getImg('img/mq_placeholder_light.png')
        "
        width="420"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Setting } from '@element-plus/icons-vue'

defineProps<{
  enabled: boolean
}>()

const emit = defineEmits<(e: 'create') => void>()

const store = useStore()
const theme = computed(() => store.state.theme)

const { t, tl } = useI18nTl('MessageQueue')

const handleCreateMQ = () => {
  emit('create')
}
</script>

<style lang="scss" scoped src="@/style/messageGuidance.scss"></style>
