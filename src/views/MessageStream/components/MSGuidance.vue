<template>
  <div class="message-guidance">
    <div class="guidance-content">
      <div class="guidance-text">
        <h2 class="guidance-title">{{ tl('createFirstMSTitle') }}<BetaTag /></h2>
        <div class="guidance-description">
          <p>{{ tl('msGuidance') }}</p>
          <template v-if="!enabled">
            <p class="disabled-tip">{{ tl('msDisabledTip') }}</p>
            <LinkButton
              :icon="Setting"
              :disabled="!$hasPermission('put')"
              :to="{ name: 'mqtt-streams' }"
            >
              {{ t('Base.setting') }}
            </LinkButton>
          </template>
        </div>
        <el-button
          v-if="enabled"
          type="primary"
          :disabled="!$hasPermission('post')"
          @click="handleCreateMS"
        >
          {{ tl('createMessageStreamBtn') }}
        </el-button>
      </div>
      <img
        class="illustration-placeholder"
        :src="
          theme === 'dark'
            ? getImg('img/ms_placeholder_dark.png')
            : getImg('img/ms_placeholder_light.png')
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

const { t, tl } = useI18nTl('MessageStream')

const store = useStore()
const theme = computed(() => store.state.theme)

const handleCreateMS = () => {
  emit('create')
}
</script>

<style lang="scss" scoped src="@/style/messageGuidance.scss"></style>
