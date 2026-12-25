/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { UNAUTHORIZED_ROLE_RESPONSE } from '@/common/customErrorCode'
import http from '@/common/http'
import { ListDataWithPagination } from '@/types/common'
import {
  Alarm,
  ChartDataItem,
  NodeInfo,
  NodeStatisticalData,
  Prometheus,
  StatsD,
  OpenTelemetry,
  LicenseConfig,
  LicenseData,
  LicenseHwmMetric,
  LicenseHwmHistoryPeriod,
  LicenseHwmHistoryResponse,
} from '@/types/dashboard'
import { OpenTelemetryWhiteListType } from '@/types/enum'
import { ClusterInfo } from '@/types/typeAlias'

const handleRoleErrorLocally = { errorsHandleCustomByCode: [UNAUTHORIZED_ROLE_RESPONSE] }

//account
export function logout(username: string, backend: 'ldap' | 'local' = 'local') {
  return http.post(`/logout?backend=${backend}`, { username })
}

// License
export function loadLicenseInfo(): Promise<LicenseData> {
  return http.get('/license')
}
export function updateLicense(key: string) {
  return http.post('/license', { key })
}
export function loadLicenseConfig(): Promise<LicenseConfig> {
  return http.get('/license/setting')
}
export function updateLicenseConfig(body: LicenseConfig): Promise<LicenseConfig> {
  return http.put('/license/setting', body)
}

export function loadLicenseHwmHistory(
  metric: LicenseHwmMetric,
  period: LicenseHwmHistoryPeriod,
  limit?: number,
): Promise<LicenseHwmHistoryResponse> {
  const params: Record<string, string | number> = { period }
  if (limit !== undefined) {
    params.limit = limit
  }
  return http.get(`/license/${metric}_hwm_history`, { params })
}

//metrics
export function loadMetrics(
  node?: string,
): Promise<NodeStatisticalData | Array<NodeStatisticalData>> {
  const aggregate = !node ? 'true' : 'false'
  return http.get('/metrics', { params: { aggregate, node } })
}

export function loadCurrentMetrics(
  handleUnauthorizedRole = false,
): Promise<Record<string, number>> {
  return http.get('/monitor_current', {
    doNotTriggerProgress: true,
    ...(handleUnauthorizedRole ? handleRoleErrorLocally : {}),
  })
}

export function loadChartData(time: number): Promise<Array<ChartDataItem>> {
  return http.get('/monitor', { params: { latest: time }, ...handleRoleErrorLocally })
}

export function resetMonitorData(): Promise<void> {
  return http.delete('/monitor')
}

//metrics integration
export function getStatsD(): Promise<StatsD> {
  return http.get('/statsd')
}

export function setStatsD(body: StatsD): Promise<StatsD> {
  return http.put('/statsd', body)
}

export function getPrometheus(): Promise<Prometheus> {
  return http.get('/prometheus')
}

export function setPrometheus(body: Prometheus): Promise<Prometheus> {
  return http.put('/prometheus', body)
}

export function getOpenTelemetry(): Promise<OpenTelemetry> {
  return http.get('/opentelemetry')
}

export function setOpenTelemetry(body: OpenTelemetry): Promise<OpenTelemetry> {
  return http.put('/opentelemetry', body)
}

export const queryOpenTelemetrySampleWhiteList = (type: OpenTelemetryWhiteListType) => {
  return http.get(`/opentelemetry/whitelist/${encodeURIComponent(type)}`)
}

export const updateOpenTelemetrySampleWhiteList = (
  type: OpenTelemetryWhiteListType,
  list: Array<string>,
) => {
  return http.post(`/opentelemetry/whitelist/${encodeURIComponent(type)}`, list)
}

// Nodes
export async function loadNodes(
  doNotTriggerProgress = false,
  // The backend node_info multicall can take up to 30 seconds before returning unreachable.
  timeout = 35000,
  handleUnauthorizedRole = false,
): Promise<Array<NodeInfo>> {
  return http.get('/nodes', {
    doNotTriggerProgress,
    timeout,
    ...(handleUnauthorizedRole ? handleRoleErrorLocally : {}),
  })
}

export async function loadNodeDetail(node: string): Promise<NodeInfo> {
  return http.get(`/nodes/${encodeURIComponent(node)}`, { timeout: 35000 })
}

export async function loadStats(
  handleUnauthorizedRole = false,
): Promise<Array<NodeStatisticalData>> {
  return http.get('/stats', {
    doNotTriggerProgress: true,
    ...(handleUnauthorizedRole ? handleRoleErrorLocally : {}),
  })
}

export function loadNodeStats(node: string): Promise<NodeStatisticalData> {
  return http.get(`/nodes/${encodeURIComponent(node)}/stats`)
}

//Alarms
export async function loadAlarm(
  history = false,
  params = {},
): Promise<ListDataWithPagination<Alarm>> {
  return http.get('/alarms', {
    params: { activated: String(!history), ...params },
  })
}

export async function clearHistoryAlarm() {
  return http.delete('/alarms')
}

export async function deactivateAlarm(name: string) {
  return http.post(`/alarms/force_deactivate`, { name })
}

// invite node
export const getClusterNodes = (): Promise<ClusterInfo> => {
  return http.get('/cluster')
}

export const updateCluster = (body: ClusterInfo) => {
  return http.put('/cluster', body)
}

export const inviteNode = (nodeName: string) => {
  return http.put(`/cluster/${encodeURIComponent(nodeName)}/invite`, { timeout: 60000 })
}

// remove cluster node
export const forceLeaveNode = (nodeName: string) => {
  return http.delete(`/cluster/${encodeURIComponent(nodeName)}/force_leave`).catch()
}

//topics
export const listTopics = (params: any = {}) => {
  params.topic = params.topic || undefined
  return http.get('/topics', { params })
}

// get subs
export function listSubscriptions(params = {}) {
  return http.get('/subscriptions', { params })
}
