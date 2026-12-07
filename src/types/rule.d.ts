import { Merge } from 'type-fest'
import type { AiAnthropicProvider, AiOpenaiDecisionsProvider } from './schemas/aiCompletion.schemas'
import {
  BackendI18n,
  LocalizedText,
  MetricsData,
  MetricsDataWithExtraData,
  PageParams,
  SSL,
} from './common'
import {
  BridgeType,
  ConnectionStatus,
  ConnectorType,
  FallbackActionKind,
  MQTTBridgeDirection,
  ProtobufCreationMethod,
  QoSLevel,
  SchemaRegistryType,
} from './enum'
import {
  AIProviderForm,
  AnthropicCompletion,
  OpenAICompletion,
  DecisionsCompletion,
  RuleActionStatus,
  SchemaRegistryDetail,
  SchemaRegistryExternalHttp,
  SchemaRegistryProtobufBundle,
  SchemaRegistryProtobufDetail,
} from './typeAlias'
import { UploadRawFile } from 'element-plus'

export interface NodeStatus {
  node: string
  status: string
}

export interface Headers {
  'content-type': string
}

export interface RePub {
  payload: string
  topic: string
  qos: QoSLevel
  retain: boolean
  mqtt_properties: Record<string, string>
  user_properties: string
  direct_dispatch: boolean | string
}

export interface OutputItemObj {
  function: string
  args?: RePub
}

/**
 * is string when output is bridge
 * is obj when output is console or repub
 */
export type OutputItem = string | OutputItemObj

export type FromData = Array<string>

export interface BasicRule {
  id: string
  name?: string
  sql: string
  actions: Array<OutputItem>
  description: string
  enable: boolean
  consume_message?: boolean
  namespace?: string
}

export interface RuleForm extends BasicRule {
  created_at: string
  from: FromData
}

export interface RuleItem extends RuleForm {
  id: string
  action_details?: Array<RuleActionStatus>
  namespace?: string
}

export interface ResourceOpt {
  worker_pool_size: number
  dispatch_strategy?: 'per_clientid' | 'random'
  request_ttl?: string
  health_check_interval: string
  query_mode: 'async' | 'sync'
  inflight_window?: number
  start_timeout?: string

  max_buffer_bytes: string

  batch_size?: number
}

export interface BridgeBaseData {
  /**
   * create by front end {type}:{name}
   */
  id: string
  namespace?: string
  /**
   * $bridges/${id} fill in from when create/edit rule
   */
  idForRuleFrom: string
  name: string
  connector?: string
  node_status: Array<{
    node: string
    status: ConnectionStatus
  }>
  status: ConnectionStatus
  status_reason?: string
  rules: Array<string>
  type: BridgeType
  realType?: string
  local_topic?: string
  enable: boolean
  resource_opts: ResourceOpt
  /**
   * in summary, not in detail
   */
  referenced_as_fallback_action_by?: Array<{ name: string; type: string }>
}

export interface HTTPBridge extends BridgeBaseData {
  clean_start: boolean
  parameters: {
    method: string
    body?: string
    headers?: Headers
    path?: string
  }
  max_retries: number
  request_timeout: string
}

export interface MQTTBridgeTransConfiguration {
  payload: string
  qos: string | number
  retain: boolean
  topic: string
}

export interface MQTTBridgeEgress {
  pool_size?: number
  local: {
    topic: string
  }
  remote: MQTTBridgeTransConfiguration
}

export interface MQTTBridgeIngress {
  pool_size?: number
  local: MQTTBridgeTransConfiguration
  remote: {
    qos: number
    topic: string
  }
}

export interface MQTTBridge extends BridgeBaseData {
  enable: boolean
  egress: MQTTBridgeEgress
  ingress: MQTTBridgeIngress
  keepalive: string
  max_inflight: number
  password: string
  clean_start: boolean
  proto_ver: string
  retry_interval: string
  bridge_mode: boolean
  server: string
  ssl: SSL
  username: string
}

export interface MQTTOut extends BridgeBaseData {
  connector: string | Record<string, any>
  direction: MQTTBridgeDirection
  payload: string
  retain: boolean
  remote_qos: QoSLevel
}

export type MQTTIn = MQTTOut & {
  local_qos: QoSLevel
}

export type OtherBridge = { id: string; namespace?: string; name: string } & Record<string, any>

export type BridgeItem = HTTPBridge | MQTTBridge | OtherBridge

export interface ConnectorForm {
  type: BridgeType
  name: string
  description: string
  [key: string]: any
}

export interface Connector extends ConnectorForm {
  /**
   * After getting the data, concat the type and the name
   * {type}:{name}
   */
  id: string
  status: ConnectionStatus
  status_reason?: string
  enable: boolean
  namespace?: string | null
}

export interface Action {
  type: BridgeType
  name: string
  /**
   * After getting the data, concat the type and the name
   * {type}:{name}
   */
  id: string
  namespace?: string | null
  status: ConnectionStatus
  status_reason?: string
  rules: Array<string>
  enable: boolean
  connector: string
  resource_opts: ResourceOpt
  fallback_actions: Array<FallbackAction>
  [key: any]: any
  [key: string]: any
}

export type Source = Action

export type BridgeMetricsData = MetricsData

export type BridgeItemWithMetrics = BridgeItem & BridgeMetricsData

export interface ConnectorBase {
  name: string
}

export type ConnectorMQTT = Omit<ConnectorBase, 'type'> & {
  /**
   * create by front end {type}:{name}
   */
  id: string
  type: ConnectorType.MQTT
  clean_start: boolean
  clientid: string
  keepalive: string
  max_inflight: number
  mode: string
  password: string
  proto_ver: string
  retry_interval: string
  server: string
  ssl: SSL
  username: string
}

export type ConnectorItem = ConnectorMQTT

/**
 * 0: template 1: desc
 */
export type TestColumnItem = [string, string]

export interface RuleEvent {
  columns: string[]
  description: BackendI18n
  event: string
  sql_example: string
  test_columns: Record<string, TestColumnItem>
  title: LocalizedText
}

export interface FilterParamsForQueryRules {
  enable?: boolean
  from?: string
  like_id?: string
  like_from?: string
  like_description?: string
  match_from?: string
  source?: string
  action?: string
  ns?: string
  only_global?: boolean
}

export type ParamsForQueryRules = FilterParamsForQueryRules & PageParams

export type RuleItem = {
  actions?: Array<Record<string, unknown> | string>
  id?: string
  enable?: boolean
  sql?: string
  description?: string
}

export type RuleMetrics = MetricsDataWithExtraData<{ id: string }>

export interface FallbackActionRepublish {
  kind: FallbackActionKind.Republish
  args: RePub
}

export interface FallbackActionReference {
  kind: FallbackActionKind.Reference
  type: BridgeType
  name: string
}

export type FallbackAction = FallbackActionRepublish | FallbackActionReference

export type NormalSchemaRegistry = {
  name: string
  description: string
  type: SchemaRegistryType
  source: string
}

export type SchemaRegistry =
  | NormalSchemaRegistry
  | SchemaRegistryExternalHttp
  | SchemaRegistryProtobufBundle

type ProtobufMethodControl = {
  protobuf_creation_method: ProtobufCreationMethod
}

export type SchemaRegistryCreationForm = Merge<
  Merge<
    Merge<Merge<SchemaRegistryExternalHttp, NormalSchemaRegistry>, SchemaRegistryProtobufBundle>,
    { bundle?: UploadRawFile }
  >,
  ProtobufMethodControl
>

export type SchemaRegistryProtobufBundleEditForm = Merge<
  ProtobufMethodControl &
    SchemaRegistryProtobufDetail &
    Pick<SchemaRegistryProtobufBundle, 'bundle' | 'root_proto_file'>,
  { bundle?: UploadRawFile | string; root_proto_path?: string }
>

export type SchemaRegistryEditForm =
  | Exclude<SchemaRegistryDetail, SchemaRegistryProtobufDetail>
  | SchemaRegistryProtobufBundleEditForm

export type SchemaRegistryCreateData =
  | NormalSchemaRegistry
  | SchemaRegistryExternalHttp
  | FormData<SchemaRegistryProtobufBundle>

export type SchemaRegistryUpdateData =
  | Omit<SchemaRegistryExternalHttp | NormalSchemaRegistry, 'name'>
  | FormData<SchemaRegistryProtobufBundle>

export type SchemaRegistryExternalHttpParameters = SchemaRegistryExternalHttp['parameters']

type OmitCompletionKeys = 'name' | 'provider_name' | 'type'
type AICompletion<T> = Omit<T, OmitCompletionKeys>
type AITotalConfig<T, Provider = AIProviderForm> = Provider & {
  provider_name?: string
  input: string
  alias: string
} & AICompletion<T>

export type AIOpenAIConfig = AITotalConfig<OpenAICompletion>
export type AIAnthropicConfig = AITotalConfig<AnthropicCompletion, AiAnthropicProvider>
export type AIDecisionsConfig = AITotalConfig<DecisionsCompletion, AiOpenaiDecisionsProvider>
export type AIConfig = AIOpenAIConfig | AIAnthropicConfig | AIDecisionsConfig

export type FlowDataItemForSubmit<T> = {
  isCreated: boolean
  data: T
}

export interface GenerateSQLPayload {
  language: string
  version: string
  description: string
  topics?: string
  exampleInput?: string
  exampleOutput?: string
}

export interface GenerateSQLResponse {
  sql: string
}

export interface NsParams {
  ns?: string
}

export interface NsWithGlobalParams extends NsParams {
  only_global?: boolean
}
