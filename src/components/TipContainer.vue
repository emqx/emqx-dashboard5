<template>
  <div class="tip-container">
    <p class="result-tip">
      <el-icon class="icon-tip" :class="{ 'is-info': type === 'info' }">
        <InfoFilled v-if="type === 'info'" />
        <WarningFilled v-else />
      </el-icon>
      <span v-if="!$slots.default">{{ content }}</span>
      <slot v-else />
    </p>
  </div>
</template>

<script setup lang="ts">
import { InfoFilled, WarningFilled } from '@element-plus/icons-vue'

defineProps({
  type: {
    type: String as PropType<'warning' | 'info'>,
    default: 'warning',
  },
  content: {
    type: String,
  },
})
</script>

<style lang="scss">
.tip-container {
  margin-bottom: 12px;
  padding: 8px;
  background-color: var(--color-bg-split);
  border: 1px solid var(--color-border-normal);
  border-radius: var(--border-radius-small);
  .result-tip {
    display: flex;
    align-items: flex-start;
  }
  .icon-tip {
    --color: var(--el-color-warning);
    margin-right: 4px;
    margin-top: 3px;
    vertical-align: text-top;
    &.is-info {
      --color: #409eff;
    }
  }
  .result-tip {
    margin-top: 0;
    margin-bottom: 0;
    line-height: 1.5;
  }
  .markdown-content {
    .markdown-body {
      background-color: unset !important;
      font-size: inherit !important;
      color: inherit;
    }
  }
}
</style>
