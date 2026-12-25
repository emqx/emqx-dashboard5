<template>
  <div class="license app-wrapper with-padding-top">
    <el-card class="license-card app-card">
      <el-tabs v-model="activeTab">
        <el-tab-pane :label="tl('currentConfig')" name="settings">
          <div class="license-info">
            <el-descriptions :title="tl('basic')" :column="1">
              <el-descriptions-item :label="tl('numberOfConnectionLines')">
                <el-progress
                  :stroke-width="20"
                  :percentage="licensePercentage"
                  :status="isWarningUsage ? 'warning' : ''"
                  :format="
                    () =>
                      `${formatNumber(currentConnections)}/${formatNumber(licenseData.max_sessions)}`
                  "
                  @mouseover="showTooltip = true"
                  @mouseout="showTooltip = false"
                >
                  {{
                    `${formatNumber(currentConnections)}/${formatNumber(licenseData.max_sessions)}`
                  }}
                </el-progress>
                <el-tooltip
                  :visible="showTooltip"
                  effect="dark"
                  popper-class="info-tooltip"
                  placement="top"
                  :content="
                    tl('usageWarning', { percentage: licenseConfig.connection_high_watermark })
                  "
                >
                  <div
                    v-show="showTooltip"
                    class="marked"
                    :style="{ left: markedLeftPosition }"
                  ></div>
                </el-tooltip>
              </el-descriptions-item>
              <el-descriptions-item :label="tl('EMQXVersion')">
                <EMQXVersion />
              </el-descriptions-item>
              <el-descriptions-item :label="`${tl('maxTps')}${t('Base.colon')}`">
                {{
                  licenseData.max_tps === INFINITY_VALUE ? t('Base.infinite') : licenseData.max_tps
                }}
              </el-descriptions-item>
              <template v-if="!isEvaluationLicense && !isCommunityLicense">
                <el-descriptions-item :label="tl('customer')">
                  <span>
                    {{ licenseData.customer }}
                    <!-- TRIAL -->
                    <el-tooltip
                      v-if="
                        licenseData.type === LicenseType.Trial &&
                        !isEvaluationLicense &&
                        licenseData.expiry === false
                      "
                      effect="dark"
                      :content="tl('forTrialEdition')"
                      placement="top"
                      :visible-arrow="false"
                    >
                      <el-tag type="warning">{{ tl('trialEdition') }}</el-tag>
                    </el-tooltip>
                  </span>
                </el-descriptions-item>
                <el-descriptions-item :label="tl('issuanceOfEmail')">
                  {{ licenseData.email }}
                </el-descriptions-item>
                <el-descriptions-item :label="tl('issuedAt')">
                  {{ licenseData.start_at }}
                </el-descriptions-item>
                <el-descriptions-item :label="tl('expireAt')">
                  {{ licenseData.expiry_at }}
                </el-descriptions-item>
              </template>
            </el-descriptions>
            <!-- EVALUATION -->
            <el-alert v-if="isEvaluationLicense" show-icon :closable="false" type="info">
              <template #title>
                <MarkdownContent
                  :content="
                    tl('licenseEvaluationTip', {
                      n: `<strong> ${licenseData.max_sessions} </strong>`,
                    })
                  "
                />
              </template>
            </el-alert>
            <!-- COMMUNITY -->
            <el-alert v-else-if="isCommunityLicense" show-icon :closable="false" type="info">
              <MarkdownContent
                :content="
                  tl('communityLicenseTip', {
                    applyLicenseLink: docMap.applyLicense,
                    faqLinkPlaceholder: docMap.licenseFaq,
                  })
                "
              />
            </el-alert>

            <!-- EXPIRED -->
            <el-alert v-else-if="licenseData.expiry" show-icon :closable="false" type="info">
              <template #title>
                <i18n-t keypath="Dashboard.licenseExpiryTip" scope="global">
                  <a :href="docMap.applyLicense" target="_blank" rel="noopener noreferrer">
                    {{ tl('updateLicense') }}
                  </a>
                </i18n-t>
              </template>
            </el-alert>
            <!-- NOT EVALUATION (OFFICIAL OR TRIAL) -->
            <el-alert
              v-else
              :title="tl('beforeTheCertificateExpires')"
              show-icon
              :closable="false"
              type="info"
            />
            <el-button
              type="primary"
              :disabled="!$hasPermission('put')"
              @click="showUpdateDialog = true"
            >
              {{ startCase(tl('updateLicense')) }}
            </el-button>
            <el-button
              v-if="licenseData.deployment !== 'default' && !isCommunityLicense"
              type="primary"
              plain
              :disabled="!$hasPermission('post')"
              @click="showResetDialog = true"
            >
              {{ tl('resetLicense') }}
            </el-button>
          </div>
          <!-- Config -->
          <div class="license-config">
            <h3>{{ tl('licenseSettings') }}</h3>
            <el-form
              ref="licenseConfigForm"
              :model="licenseConfig"
              label-position="right"
              :label-width="isZhLang(store.state.lang) ? 216 : 245"
              :rules="rules"
              hide-required-asterisk
            >
              <el-form-item prop="connection_high_watermark">
                <template #label>
                  <FormItemLabel
                    :label="tl('connection_high_watermark')"
                    :desc="tl('connection_high_watermark_desc')"
                  />
                </template>
                <InputWithUnit
                  v-model="licenseConfig.connection_high_watermark"
                  :units="['%']"
                  :max="100"
                  :min="0"
                />
              </el-form-item>
              <el-form-item prop="connection_low_watermark">
                <template #label>
                  <FormItemLabel
                    :label="tl('connection_low_watermark')"
                    :desc="tl('connection_low_watermark_desc')"
                  />
                </template>
                <InputWithUnit
                  v-model="licenseConfig.connection_low_watermark"
                  :units="['%']"
                  :max="100"
                  :min="0"
                />
              </el-form-item>
              <el-form-item prop="high_watermark_timezone">
                <template #label>
                  <FormItemLabel
                    :label="tl('high_watermark_timezone')"
                    :desc="tl('high_watermark_timezone_desc')"
                    desc-marked
                  />
                </template>
                <el-input v-model="licenseConfig.high_watermark_timezone" />
              </el-form-item>
              <el-form-item
                v-if="licenseConfig.tps_alarm_sustain_duration !== undefined"
                prop="tps_alarm_sustain_duration"
              >
                <template #label>
                  <FormItemLabel
                    :label="tl('tps_alarm_sustain_duration')"
                    :desc="tl('tps_alarm_sustain_duration_desc')"
                    desc-marked
                  />
                </template>
                <TimeInputWithUnitSelect
                  v-model="licenseConfig.tps_alarm_sustain_duration"
                  :enabled-units="['ms', 's', 'm', 'h', 'd']"
                />
              </el-form-item>
              <el-button
                type="primary"
                :disabled="!$hasPermission('put')"
                :loading="saveLoading"
                @click="handleUpdate()"
              >
                {{ $t('Base.saveChanges') }}
              </el-button>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane :label="tl('viewHistoricalPeak')" name="history">
          <div class="license-history">
            <div class="history-toolbar">
              <el-radio-group v-model="historyMetric" class="history-metric">
                <el-radio-button value="session">{{ tl('session') }}</el-radio-button>
                <el-radio-button value="tps">TPS</el-radio-button>
              </el-radio-group>
              <CustomInputNumber
                v-if="historyPeriod === HistoryPeriod.Daily"
                :model-value="dailyHistoryLimit"
                :aria-label="tl('historyLimit')"
                :precision="0"
                :value-on-clear="dailyHistoryLimit"
                @change="dailyHistoryLimit = $event"
                class="history-limit"
                :min="1"
                controls-position="right"
              />
              <el-radio-group v-model="historyPeriod">
                <el-radio-button :value="HistoryPeriod.Daily">
                  {{ tl('daily') }}
                </el-radio-button>
                <el-radio-button :value="HistoryPeriod.Monthly">
                  {{ tl('monthly') }}
                </el-radio-button>
              </el-radio-group>
            </div>
            <h3>{{ tl(isTps ? 'tpsHighWatermarkHistory' : 'sessionHighWatermarkHistory') }}</h3>
            <p class="section-desc">
              {{ tl(isTps ? 'tpsHighWatermarkHistoryDesc' : 'sessionHighWatermarkHistoryDesc') }}
            </p>
            <el-table :data="historyRows" v-loading="historyLoading">
              <el-table-column prop="period" :label="tl('historyPeriod')" min-width="140" />
              <el-table-column
                prop="high_watermark"
                :label="tl(isTps ? 'peakTps' : 'peakSessions')"
                min-width="160"
              >
                <template #default="{ row }">
                  {{ formatNumber(row.high_watermark) }}
                </template>
              </el-table-column>
              <el-table-column prop="observed_at" :label="tl('peakObservedAt')" min-width="220">
                <template #default="{ row }">
                  {{ dateFormat(row.observed_at) }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    <LicenseUpdateDialog v-model="showUpdateDialog" @updated="loadLicenseData" />
    <LicenseResetDialog v-model="showResetDialog" @updated="loadLicenseData" />
  </div>
</template>

<script setup lang="ts">
import {
  loadCurrentMetrics,
  loadLicenseInfo,
  loadLicenseConfig,
  loadLicenseHwmHistory,
  updateLicenseConfig,
} from '@/api/common'
import LicenseUpdateDialog from './components/LicenseUpdateDialog.vue'
import LicenseResetDialog from './components/LicenseResetDialog.vue'
import { LicenseType } from '@/types/enum'
import {
  LicenseConfig,
  LicenseData,
  LicenseHwmMetric,
  LicenseHwmHistoryPeriod,
  LicenseHwmHistoryRow,
} from '@/types/dashboard'

type ValidatorFn = (
  rule: Record<string, unknown>,
  value: string,
  callback: (error?: Error) => void,
) => void

enum HistoryPeriod {
  Daily = 'daily',
  Monthly = 'monthly',
}

const { t, tl } = useI18nTl('Dashboard')
const currentConnections = ref(0)
const store = useStore()
const { docMap } = useDocLink()

const progressBarOuterWidth = ref(0)

const showUpdateDialog = ref(false)
const showResetDialog = ref(false)
const saveLoading = ref(false)
const showTooltip = ref(false)
const activeTab = ref<'settings' | 'history'>('settings')

const licenseConfig = ref<LicenseConfig>({
  connection_high_watermark: '0%',
  connection_low_watermark: '0%',
  high_watermark_timezone: 'system',
})
const licenseData: ComputedRef<LicenseData> = computed(() => store.state.licenseData)
const isEvaluationLicense = computed(() => store.getters.isEvaluationLicense)
const isCommunityLicense = computed(() => store.getters.isCommunityLicense)
const licenseConfigForm = ref<HTMLFormElement | null>(null)
const historyLoading = ref(false)
const historyPeriod = ref<LicenseHwmHistoryPeriod>(HistoryPeriod.Daily)
const dailyHistoryLimit = ref(30)
const historyMetric = ref<LicenseHwmMetric>('session')
const isTps = computed(() => historyMetric.value === 'tps')
const historyRows = ref<LicenseHwmHistoryRow[]>([])

const licensePercentage = computed(() => {
  const connection = currentConnections.value
  const { max_sessions } = licenseData.value
  const value = connection ? Math.floor((connection / max_sessions) * 100) : 0
  return value
})

const isWarningUsage = computed(() => {
  const { connection_high_watermark } = licenseConfig.value
  const highWatermark = parseInt(connection_high_watermark.replace('%', ''))
  return licensePercentage.value >= highWatermark
})

const getProgressBarWidth = () => {
  const progressBarDOM = document.querySelector('.el-progress-bar') as HTMLElement
  if (progressBarDOM) {
    return progressBarDOM.clientWidth
  }
  return 0
}

const applyLicenseConfig = (config: LicenseConfig) => {
  licenseConfig.value = {
    ...config,
    high_watermark_timezone: config.high_watermark_timezone || 'system',
  }
}

const loadLicenseData = async () => {
  try {
    licenseConfigForm.value?.resetFields()
    const [state, data, config] = await Promise.all([
      loadCurrentMetrics(),
      loadLicenseInfo(),
      loadLicenseConfig(),
    ])
    currentConnections.value = state.connections
    store.commit('SET_LICENSE_DATA', data)
    applyLicenseConfig(config)
    progressBarOuterWidth.value = getProgressBarWidth()
  } catch (error) {
    // handle error
  }
}

watch(
  [historyMetric, historyPeriod, dailyHistoryLimit],
  async ([metric, period, dailyLimit], _, onCleanup) => {
    let stale = false
    onCleanup(() => {
      stale = true
    })
    historyRows.value = []
    historyLoading.value = true
    try {
      const limit = period === HistoryPeriod.Daily ? dailyLimit : undefined
      const { data } = await loadLicenseHwmHistory(metric, period, limit)
      if (!stale) historyRows.value = data
    } catch {
      // The HTTP interceptor displays the request error.
    } finally {
      if (!stale) historyLoading.value = false
    }
  },
  { immediate: true },
)

const handleWindowResize = () => {
  progressBarOuterWidth.value = getProgressBarWidth()
}

onMounted(() => {
  window.addEventListener('resize', handleWindowResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleWindowResize)
})

const watermarkValidator = (comparison: () => string, isHigher: boolean): ValidatorFn => {
  return (rule, value, callback) => {
    const targetValue = parseInt(value.replace('%', ''))
    const comparisonValue = parseInt(comparison().replace('%', ''))
    if (isHigher && targetValue <= comparisonValue) {
      callback(new Error(tl('highWatermarkGreaterThanLow')))
    } else if (!isHigher && targetValue >= comparisonValue) {
      callback(new Error(tl('lowWatermarkLessThanHigh')))
    } else {
      callback()
    }
  }
}

const timezonePattern = /^(system|[+-]\d{2}:\d{2})$/
const timezoneValidator: ValidatorFn = (rule, value, callback) => {
  if (!value) {
    callback(new Error(tl('highWatermarkTimezoneRequired')))
  } else if (!timezonePattern.test(value)) {
    callback(new Error(tl('invalidHighWatermarkTimezone')))
  } else {
    callback()
  }
}

const rules: any = {
  connection_high_watermark: [
    { required: true, message: tl('highWatermarkRequired') },
    {
      validator: watermarkValidator(() => licenseConfig.value.connection_low_watermark, true),
    },
  ],
  connection_low_watermark: [
    { required: true, message: tl('lowWatermarkRequired') },
    {
      validator: watermarkValidator(() => licenseConfig.value.connection_high_watermark, false),
    },
  ],
  high_watermark_timezone: [{ validator: timezoneValidator }],
}

const markedLeftPosition = computed(() => {
  const percentage =
    parseFloat(licenseConfig.value.connection_high_watermark.replace('%', '')) / 100
  return progressBarOuterWidth.value * percentage - 1 + 'px'
})

const handleUpdate = async () => {
  saveLoading.value = true
  try {
    const valid = await licenseConfigForm.value?.validate()
    if (!valid) return
    const config = await updateLicenseConfig(licenseConfig.value)
    applyLicenseConfig(config)
    ElMessage.success(t('Base.updateSuccess'))
  } catch (error) {
    // handle error
  } finally {
    saveLoading.value = false
  }
}

loadLicenseData()
</script>

<style lang="scss">
html[lang='en'] .license .el-descriptions .el-descriptions__label {
  width: 95px;
}
html[lang='zh'] .license .el-descriptions .el-descriptions__label {
  width: 123px;
}
.license {
  .el-card__body {
    width: 75%;
  }
  .el-progress {
    cursor: pointer;
  }
  .el-descriptions__content {
    position: relative;
  }
  .marked {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    background-color: #f19710;
  }
  .license-info {
    margin-bottom: 48px;
    .el-descriptions
      .el-descriptions__body
      .el-descriptions__table:not(.is-bordered)
      .el-descriptions__cell {
      display: flex;
      align-items: center;
    }
    .el-descriptions .el-descriptions__label {
      text-align: right;
    }
    .el-descriptions__content:not(.is-bordered-label) {
      flex-grow: 1;
    }
    .el-alert {
      padding: 12px 14px;
      align-items: flex-start;
      .el-alert__icon {
        margin-top: 3px;
      }
    }
    .markdown-body {
      font-size: 14px;
      background-color: transparent;
      p {
        margin-bottom: 4px;
      }
      ul {
        padding-left: 1em;
      }
    }
    .el-tag.el-tag--warning {
      margin-left: 12px;
      .el-tag__content {
        &::before {
          content: '';
          display: inline-block;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: currentColor;
          margin-right: 8px;
          vertical-align: middle;
        }
      }
    }
  }
  .license-config {
    width: 50%;
    .el-form-item {
      margin-bottom: 24px;
    }
  }
  .license-history {
    h3 {
      margin: 0;
      line-height: 1.4;
    }
    .section-desc {
      margin: 4px 0 16px;
      color: var(--color-text-secondary);
      font-size: 14px;
      line-height: 1.6;
    }
    .history-toolbar {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 12px;
      margin: 16px 0;
    }
    .history-metric {
      margin-right: auto;
    }
    .history-limit {
      width: 120px;
    }
  }
  .el-button {
    margin-top: 16px;
  }
}
</style>
