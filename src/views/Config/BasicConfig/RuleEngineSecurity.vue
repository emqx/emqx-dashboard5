<template>
  <el-result
    v-if="!canAccessCurrentRoute"
    icon="warning"
    title="403"
    :sub-title="tl('ssrfPolicyGlobalUsersOnly')"
  />
  <div v-else class="rule-engine-security app-wrapper with-padding-top">
    <el-card class="app-card allow-overflow schema-form">
      <el-skeleton v-if="configLoading" :rows="10" animated />
      <div v-else-if="ssrfConfig" class="schema-form">
        <el-row>
          <el-col :span="18" class="custom-col">
            <el-alert class="mb-6 security-tip" type="info" :closable="false" show-icon>
              <MarkdownContent :content="tl('ruleEngineSsrfPolicyTip')" in-tooltip />
            </el-alert>
          </el-col>
        </el-row>

        <el-form
          class="configuration-form"
          label-position="right"
          :label-width="isZhLang(store.state.lang) ? 172 : 212"
        >
          <el-row>
            <el-col :span="18" class="custom-col">
              <el-form-item>
                <template #label>
                  <FormItemLabel
                    :label="tl('ssrfProtectionStatus')"
                    :desc="tl('enableSsrfProtectionDesc')"
                    desc-marked
                  />
                </template>
                <el-tag :type="ssrfConfig.enable ? 'success' : 'info'">
                  {{ $t(ssrfConfig.enable ? 'Base.enabled' : 'Base.disabled') }}
                </el-tag>
              </el-form-item>
            </el-col>
            <el-col :span="18" class="custom-col">
              <el-form-item>
                <template #label>
                  <FormItemLabel
                    :label="tl('allowedCIDRRanges')"
                    :desc="tl('allowedCIDRRangesDesc')"
                    desc-marked
                  />
                </template>
                <span>{{ ssrfConfig.allow_cidrs.join(', ') || '-' }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="18" class="custom-col">
              <el-form-item>
                <template #label>
                  <FormItemLabel
                    :label="tl('deniedCIDRRanges')"
                    :desc="tl('deniedCIDRRangesDesc')"
                    desc-marked
                  />
                </template>
                <span>{{ ssrfConfig.deny_cidrs.join(', ') || '-' }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="18" class="custom-col">
              <el-form-item>
                <template #label>
                  <FormItemLabel
                    :label="tl('deniedHostnames')"
                    :desc="tl('deniedHostnamesDesc')"
                    desc-marked
                  />
                </template>
                <span>{{ ssrfConfig.deny_hosts.join(', ') || '-' }}</span>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <el-empty v-else :description="tl('ssrfPolicyUnavailable')" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { getRuleEngineConfigs } from '@/api/config'
import type { RuleEngineSSRF } from '@/types/config'

const { tl } = useI18nTl('BasicConfig')
const store = useStore()
const canAccessCurrentRoute = computed(() => !store.getters.isNamespaceUser)

const configLoading = ref(true)
const ssrfConfig = ref<RuleEngineSSRF>()

const loadData = async () => {
  try {
    const { ssrf } = await getRuleEngineConfigs()
    ssrfConfig.value = ssrf
  } catch {
    // The HTTP client displays request errors.
  } finally {
    configLoading.value = false
  }
}

if (canAccessCurrentRoute.value) {
  loadData()
}
</script>

<style lang="scss">
.rule-engine-security {
  .custom-col {
    margin-bottom: 12px;
  }

  .el-alert.security-tip {
    align-items: flex-start;
    margin-bottom: 12px;
    .el-icon {
      margin-top: 16px;
      font-size: 16px;
    }
  }
}
</style>
