export type GetLicenseTpsHwmHistoryPeriod =
  (typeof GetLicenseTpsHwmHistoryPeriod)[keyof typeof GetLicenseTpsHwmHistoryPeriod]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetLicenseTpsHwmHistoryPeriod = {
  daily: 'daily',
  monthly: 'monthly',
} as const

export type GetLicenseTpsHwmHistoryParams = {
  limit?: number
  period?: GetLicenseTpsHwmHistoryPeriod
}

export type PutLicenseSetting400Code =
  (typeof PutLicenseSetting400Code)[keyof typeof PutLicenseSetting400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PutLicenseSetting400Code = {
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PutLicenseSetting400 = {
  code?: PutLicenseSetting400Code
  message?: string
}

export type PutLicenseSetting200HighWatermarkTimezone = 'system' | string

export type PutLicenseSetting200 = {
  connection_high_watermark?: string
  connection_low_watermark?: string
  high_watermark_timezone?: PutLicenseSetting200HighWatermarkTimezone
  tps_alarm_sustain_duration?: string
}

export type PutLicenseSettingBodyHighWatermarkTimezone = 'system' | string

export type PutLicenseSettingBody = {
  connection_high_watermark?: string
  connection_low_watermark?: string
  high_watermark_timezone?: PutLicenseSettingBodyHighWatermarkTimezone
  tps_alarm_sustain_duration?: string
}

export type GetLicenseSetting200HighWatermarkTimezone = 'system' | string

export type GetLicenseSetting200 = {
  connection_high_watermark?: string
  connection_low_watermark?: string
  high_watermark_timezone?: GetLicenseSetting200HighWatermarkTimezone
  tps_alarm_sustain_duration?: string
}

export type GetLicenseSessionHwmHistoryPeriod =
  (typeof GetLicenseSessionHwmHistoryPeriod)[keyof typeof GetLicenseSessionHwmHistoryPeriod]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetLicenseSessionHwmHistoryPeriod = {
  daily: 'daily',
  monthly: 'monthly',
} as const

export type GetLicenseSessionHwmHistoryParams = {
  limit?: number
  period?: GetLicenseSessionHwmHistoryPeriod
}

export type PostLicense400Code = (typeof PostLicense400Code)[keyof typeof PostLicense400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostLicense400Code = {
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostLicense400 = {
  code?: PostLicense400Code
  message?: string
}

export type PostLicense200 = { [key: string]: unknown }

export type GetLicense200 = { [key: string]: unknown }

export interface LicenseHttpApiTpsHwmRow {
  /** @minimum 0 */
  high_watermark?: number
  observed_at?: string
  period?: string
}

export type LicenseHttpApiTpsHwmHistoryPeriod =
  (typeof LicenseHttpApiTpsHwmHistoryPeriod)[keyof typeof LicenseHttpApiTpsHwmHistoryPeriod]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const LicenseHttpApiTpsHwmHistoryPeriod = {
  daily: 'daily',
  monthly: 'monthly',
} as const

export interface LicenseHttpApiTpsHwmHistory {
  /** @minimum 0 */
  count?: number
  data?: LicenseHttpApiTpsHwmRow[]
  period?: LicenseHttpApiTpsHwmHistoryPeriod
}

export interface LicenseHttpApiSessionHwmRow {
  /** @minimum 0 */
  high_watermark?: number
  observed_at?: string
  period?: string
}

export type LicenseHttpApiSessionHwmHistoryPeriod =
  (typeof LicenseHttpApiSessionHwmHistoryPeriod)[keyof typeof LicenseHttpApiSessionHwmHistoryPeriod]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const LicenseHttpApiSessionHwmHistoryPeriod = {
  daily: 'daily',
  monthly: 'monthly',
} as const

export interface LicenseHttpApiSessionHwmHistory {
  /** @minimum 0 */
  count?: number
  data?: LicenseHttpApiSessionHwmRow[]
  period?: LicenseHttpApiSessionHwmHistoryPeriod
}

export type LicenseHttpApiKeyLicenseKey = 'default' | 'evaluation' | string

export interface LicenseHttpApiKeyLicense {
  key: LicenseHttpApiKeyLicenseKey
}
