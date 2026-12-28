import { EmqxForceShutdown, EmqxMqttMaxSessionExpiryInterval } from '@/types/typeAlias'
import type {
  EmqxFlappingDetect,
  EmqxFlappingDetectDimension,
  EmqxMqttHibernateAfter,
  EmqxMqttMinorGcAfter,
  EmqxMqttMinorGcEvery,
} from '@/types/schemas/configs.schemas'
import { LogConf, NamespaceConfig } from './typeAlias'
import type { SSL } from './common'

export interface SubTabComponent extends ComponentPublicInstance {
  index: number
  reloading: () => void
}

export interface Cluster {
  name: string
  discovery_strategy: string
  autoclean: string
  autoheal: boolean
  static: Static
  mcast: Mcast
  proto_dist: string
  dns: Dns
  etcd: Etcd
  k8s: K8s
}

export interface Static {
  seeds: string
}

export interface Mcast {
  addr: string
  ports: number[]
  iface: string
  ttl: number
  loop: boolean
  sndbuf: string
  recbuf: string
  buffer: string
}

export interface Dns {
  name: string
  app: string
}

export interface Etcd {
  server: string
  prefix: string
  node_ttl: string
  ssl: SSL
}

export interface SSL {
  enable: boolean
  cacertfile: string
  certfile: string
  keyfile: string
  verify: string
  reuse_sessions: boolean
  depth: number
  password: string
  versions: string[]
  ciphers: string[]
  user_lookup_fun: string
  secure_renegotiate: boolean
  server_name_indication: string
}

export interface K8s {
  apiserver: string
  service_name: string
  address_type: string
  app_name: string
  namespace: string
  suffix: string
}

export type Log = LogConf

export interface OverloadKill {
  enable: boolean
  qlen: number
}

export interface BurstLimit {
  enable: boolean
  max_count: number
  window_time: string
}

export interface Name {
  file: string
  rotation: Rotation
  max_size: string
  level: string
  time_offset: string
  formatter: string
  overload_kill: OverloadKill2
  burst_limit: BurstLimit2
}

export interface Rotation {
  enable: boolean
  count: number
}

export interface OverloadKill2 {
  enable: boolean
  qlen: number
}

export interface BurstLimit2 {
  enable: boolean
  max_count: number
  window_time: string
}

export interface DashboardManagedCerts {
  bundle_name: string
}

export interface DashboardHttpListener {
  enable?: boolean
  bind?: string | number
}

export interface DashboardHttpsListener extends DashboardHttpListener {
  ssl_options?: Partial<Omit<SSL, 'enable'>>
}

export interface Dashboard {
  listeners?: {
    http?: DashboardHttpListener
    https?: DashboardHttpsListener
  }
  [key: string]: unknown
}

export interface RuleEngineSSRF {
  enable: boolean
  allow_cidrs: string[]
  deny_cidrs: string[]
  deny_hosts: string[]
}

export interface RuleEngine {
  ignore_sys_message?: boolean
  jq_function_default_timeout?: string
  jq_implementation_module?: string
  rules?: Record<string, unknown>
  ssrf?: RuleEngineSSRF
}

export interface Listener {
  protocol: string
  bind: number
  num_acceptors: number
  max_connections: number
  backlog: number
  send_timeout: string
  inet6: boolean
  ipv6_v6only: boolean
  enable?: boolean
  cacertfile?: string
  certfile?: string
  keyfile?: string
  verify?: string
  reuse_sessions?: boolean
  depth?: number
  password?: string
  versions?: string[]
  ciphers?: string[]
  user_lookup_fun?: string
  secure_renegotiate?: boolean
  dhfile?: string
  honor_cipher_order?: boolean
  client_renegotiation?: boolean
  handshake_timeout?: string
}

export interface Zones {
  [key: string]: Zone
}

export interface Zone {
  mqtt: Mqtt
  stats: Stats
  flapping_detect: FlappingDetect
  force_shutdown: EmqxForceShutdown
  conn_congestion: ConnCongestion
  force_gc: ForceGc
  overload_protection: OverloadProtection
  durable_sessions: DurableSessions
}

export interface Mqtt {
  idle_timeout: string
  stats_emit_interval?: string
  hibernate_after?: EmqxMqttHibernateAfter
  min_heap_size?: number
  minor_gc_every?: EmqxMqttMinorGcEvery
  minor_gc_after?: EmqxMqttMinorGcAfter
  max_packet_size: string
  max_connect_packet_size?: string
  max_connect_user_properties?: number | 'infinity'
  max_clientid_len: number
  max_topic_levels: number
  max_qos_allowed: string
  max_topic_alias: number
  retain_available: boolean
  wildcard_subscription: boolean
  shared_subscription: boolean
  ignore_loop_deliver: boolean
  strict_mode: boolean
  response_information: string
  server_keepalive: string
  keepalive_multiplier: number
  max_subscriptions: string
  upgrade_qos: boolean
  max_inflight: number
  retry_interval: string
  max_awaiting_rel: string
  await_rel_timeout: string
  session_expiry_interval: string
  max_session_expiry_interval: EmqxMqttMaxSessionExpiryInterval
  max_mqueue_len: string
  mqueue_priorities: string
  mqueue_default_priority: string
  mqueue_store_qos0: boolean
  use_username_as_clientid: boolean
  peer_cert_as_username: string
  peer_cert_as_clientid: string
  clientid_override: string
  client_attrs_init: { expression: string; set_as_attr: string }[]
  namespace_as_mountpoint: boolean
}

export interface Stats {
  enable: boolean
}

export type FlappingDetectPolicy = EmqxFlappingDetectDimension

export type FlappingDetect = EmqxFlappingDetect

export interface ConnCongestion {
  enable_alarm: boolean
  min_alarm_sustain_duration: string
}

export interface ForceGc {
  enable: boolean
  count: number
  bytes: string
}

export interface OverloadProtection {
  enable: boolean
  backoff_delay: number
  backoff_gc: boolean
  backoff_hibernation: boolean
  backoff_new_conn: boolean
}

export interface DelayedItem {
  delayed_interval: number
  delayed_remaining: number
  expected_at: string
  from_clientid: string
  from_username: string
  msgid: string
  node: string
  publish_at: string
  qos: number
  topic: string
}

export interface TeleStatus {
  enable: boolean
}

export interface Bucket {
  [key: string]: BucketName
}

export interface BucketName {
  rate: string
  capacity: string
  initial: string
  per_client: PerClient
}

export interface PerClient {
  rate: string
  initial: string
  low_water_mark: string
  capacity: string
  divisible: boolean
  max_retry_time: string
  failure_strategy: string
}

export interface AlarmSettings {
  vm: VM
  os: OS
  session?: SysmonSession
  top: Top
}

interface SysmonSession {
  total_payload_bytes_high_watermark: string
}

interface Top {
  num_items: number
  sample_interval: string
  max_procs: number
  db_hostname: string
  db_port: number
  db_username: string
  db_password: string
  db_name: string
}

interface OS {
  cpu_check_interval: string
  cpu_high_watermark: string
  cpu_low_watermark: string
  mem_check_interval: string
  sysmem_high_watermark: string
  procmem_high_watermark: string
}

interface VM {
  process_check_interval: string
  process_high_watermark: string
  process_low_watermark: string
  long_gc: string
  long_schedule: string
  large_heap: string
  busy_dist_port: boolean
  busy_port: boolean
}
export interface DurableSessions {
  enable: boolean
  batch_size: number
  idle_poll_interval: string
  heartbeat_interval: string
  session_gc_interval: string
  session_gc_batch_size: number
  message_retention_period: string
}

export interface NamespaceItem {
  ns: string
  config: NamespaceConfig
  /**
   * if true, the namespace just can view, not edit
   */
  not_explicit_created?: boolean
  created_at?: number
}

export interface NamespaceMetrics {
  builtin_authn_record_count: number
  builtin_authz_record_count: number
  session_count: number
  messaging_stats: {
    'messages.received': number
    'messages.sent': number
    'client.connect': number
    'actions.executed': number
    [key: string]: number
  }
}
