import {
  GetAuthentication200Item,
  AuthnBuiltinDbManual,
  AuthnBuiltinDbGenerated,
  AuthnJwtPublicKeyOnMissingJwt,
  AuthCacheConfig,
  EmqxAuthnApiResponseAuthnSettings,
  EmqxAuthnApiResponseAuthnSettingsIgnoreBackendFailures,
} from './schemas/authentication.schemas'
import type {
  EmqxAuthnApiRequestUserCreate,
  EmqxAuthnApiRequestUserUpdate,
  EmqxAuthnApiResponseUserWithPassword,
} from './schemas/authentication.schemas'
import {
  EmqxAuthzApiMnesiaRuleItemAction,
  EmqxAuthzApiMnesiaRuleItemPermission,
  GetAuthorizationSettings200IgnoreBackendFailures,
  GetAuthorizationSettings200IgnoreRuleRenderFailures,
} from './schemas/authorization.schemas'
import {
  EmqxManagedCertsServer,
  PostGatewaysNameListenersBody,
} from './schemas/gatewayListeners.schemas'
import {
  EmqxGatewayApiCoap,
  EmqxGatewayApiStomp,
  EmqxGatewayApiLwm2m,
  EmqxGatewayApiMqttsn,
  EmqxGatewayApiGatewayOverview,
  GatewayCoapBlockwise,
  PutGatewaysNameBody,
} from './schemas/gateways.schemas'
import type { Merge, ValueOf } from 'type-fest'
import { FileTransferFileTransfer } from './schemas/fileTransfer.schemas'
import {
  GetAuditParams as GetAuditParamsType,
  AuditAudit,
  GetAuditFrom,
  GetAuditOperationResult,
} from './schemas/audit.schemas'
import {
  A2aRegistryA2aRegistry,
  EmqxLog,
  EmqxManagedCerts,
  EmqxSslClientOptsHostnameCheck,
} from './schemas/configs.schemas'
import type {
  SchemaValidationValidation,
  SchemaValidationHttpApiReorder,
  SchemaValidationHttpApiGetMetrics,
  SchemaValidationValidationChecksItem,
} from './schemas/schemaValidation.schemas'
import {
  SchemaValidationValidationFailureAction,
  SchemaValidationValidationStrategy,
  SchemaValidationLogFailureLevel,
} from './schemas/schemaValidation.schemas'
import type {
  MessageTransformationTransformation,
  MessageTransformationOperation,
} from './schemas/messageTransformation.schemas'
import {
  MessageTransformationTransformationFailureAction,
  MessageTransformationLogFailureLevel,
  MessageTransformationHttpApiDryrunTransformation,
} from './schemas/messageTransformation.schemas'
import type { DashboardSso, DashboardSaml, SsoLdap, SsoOidc } from './schemas/configs.schemas'
import type {
  DashboardSsoLoginSuccessResponse,
  DashboardSsoMfaMfaSetupInfoRequest,
  DashboardSsoMfaMfaSetupInfoResponse,
  DashboardSsoMfaMfaSetupRequest,
  DashboardSsoMfaMfaVerifyRequest,
} from './schemas/dashboardSingleSignOn.schemas'
import type { SSL } from './common'
import {
  SsoOidcPreferredAuthMethodsItem,
  SsoOidcProvider,
  SsoOidcBackend,
  SsoLdapBackend,
  DashboardSamlBackend,
  SsoClientFileJwksType,
  SsoOidcNameVarSource,
  SsoOidcRoleSource,
  SsoOidcNamespaceSource,
} from './schemas/configs.schemas'
import type {
  PostRelupPackageUploadBody,
  RelupRunningStatus,
  RelupPackage,
  RelupRunningStatusStatus as TypeRelupRunningStatusStatus,
} from './schemas/relup.schemas'
import { RelupRunningStatusStatus } from './schemas/relup.schemas'
import type {
  ClusterLink,
  ClusterLinkLinkConfigResponse,
  ClusterLinkLinkMetricsResponse,
  GetCluster200,
  PutClusterLinksLinkNameBody,
} from './schemas/cluster.schemas'
import {
  SchemaRegistryConfluentSchemaRegistryType,
  SchemaRegistryProtobufBundleSourceType,
} from './schemas/schemaRegistry.schemas'
import type {
  GetSchemaRegistryName200,
  PostSchemaRegistryProtobufBundleBody,
  SchemaRegistryExternalRegistryApiCreateConfluentSchemaRegistry,
  SchemaRegistryGetExternalHttp,
  SchemaRegistryGetProtobuf,
  SchemaRegistryPostExternalHttp,
} from './schemas/schemaRegistry.schemas'
import type {
  OpentelemetryE2eTracingOptions,
  OpentelemetryOtelLogs,
  OpentelemetryOtelMetrics,
  OpentelemetryOtelTraces,
} from './schemas/monitor.schemas'
import type {
  DashboardUser,
  GetCurrentUser200,
  PostCurrentUserChangePwdBody,
  PostCurrentUserMfaBody,
  PostLogin200,
  PostLoginChallenge200,
  PostLoginChallengeBody,
  PostLoginVerify200,
  PostLoginVerifyBody,
} from './schemas/dashboard.schemas'
import { DashboardUserMfa } from './schemas/dashboard.schemas'
import {
  GetMtManagedNsListParams,
  MtConfigOut,
  MtNsWithDetailsOut,
} from './schemas/multiTenancy.schemas'
import { RuleEngineActionDetails } from './schemas/rules.schemas'
import type { PluginsHealthStatus } from './schemas/plugins.schemas'
import { PluginsHealthStatusStatus } from './schemas/plugins.schemas'
import type {
  AiOpenaiDecisionsCompletionProfile,
  PostAiCompletionProfilesBody,
  PostAiProvidersBody,
  PutAiProvidersNameBody,
  AiAnthropicCompletionProfile,
  AiOpenaiCompletionProfile,
} from './schemas/aiCompletion.schemas'
import {
  AiAnthropicProviderApiPutAnthropicVersion,
  AiAnthropicProviderType,
} from './schemas/aiCompletion.schemas'
import type {
  DeleteQueueNameMessagesParams,
  GetQueues200Item,
  MqApiConfigPut,
  MqMessageQueueRegularApiPost,
  MqMessageQueueLastvalueApiPost,
  MqMessageQueueRegularApiPostDispatchStrategy,
  MqMqIndividualLimits,
  PutQueueNameBody,
} from './schemas/messageQueue.schemas'
import type {
  TopicMetrics2CollectionCreate,
  TopicMetrics2CollectionView,
  TopicMetrics2Metrics,
} from './schemas/mqtt.schemas'
import {
  MqMessageQueueRegularApiPostDispatchStrategy as MqMessageQueueDispatchStrategyValue,
  MqMqIndividualLimitsOnFull,
} from './schemas/messageQueue.schemas'
import type { GetTraceNameLog200, GetTraceNameLogParams } from './schemas/trace.schemas'
import type {
  EmqxMgmtApiCertsBundleOut,
  EmqxMgmtApiCertsFilesIn,
  EmqxMgmtApiCertsTrustedCertOut,
  EmqxMgmtApiCertsTrustsDeleteOut,
  EmqxMgmtApiCertsTrustsIn,
  EmqxMgmtApiCertsTrustsMergeOut,
} from './schemas/tlsManagement.schemas'
import type {
  PostStreamsBody,
  PutStreamNameBody,
  StreamsApiConfigGet,
  StreamsStreamIndividualLimits,
  StreamsStreamLastvalueApiGet,
  StreamsStreamRegularApiGet,
} from './schemas/messageStream.schemas'
import { EmqxListenerWssOptsSessionTickets } from './schemas/listeners.schemas'
import {
  GetA2aCardsListParams,
  A2aCardOut as A2aCardOutType,
  A2aRegisterCardIn as A2aRegisterCardInType,
  GetA2aCardsCardOrgIdUnitIdAgentIdParams,
  PostA2aCardsCardOrgIdUnitIdAgentIdParams,
  DeleteA2aCardsCardOrgIdUnitIdAgentIdParams,
} from './schemas/a2ARegistry.schemas'
import {
  EmqxForceShutdown as EmqxForceShutdownType,
  EmqxMqttMaxSessionExpiryInterval,
} from './schemas/configs.schemas'

/* BASE */
export interface LoginResponse extends PostLogin200 {
  namespace?: string | null
}
export type ScramChallenge = PostLoginChallenge200
export type ScramChallengeRequest = PostLoginChallengeBody
export type ScramVerifyRequest = PostLoginVerifyBody
export type ScramLoginResponse = PostLoginVerify200

/* GATEWAY */
export type BlockwiseConfig = GatewayCoapBlockwise

// Basic configuration is edited separately from listeners and authentication.
// Distribute over the upsert union to preserve each gateway's required fields.
type GatewayBasicConfig<T> = T extends unknown
  ? Omit<T, 'name' | 'listeners' | 'authentication'>
  : never

export type StompGatewayConfig = GatewayBasicConfig<EmqxGatewayApiStomp>
export type CoapGatewayConfig = GatewayBasicConfig<EmqxGatewayApiCoap>
export type ExprotoGatewayConfig = any
export type Lwm2mGatewayConfig = GatewayBasicConfig<EmqxGatewayApiLwm2m>
export type MqttsnGatewayConfig = GatewayBasicConfig<EmqxGatewayApiMqttsn>

export type GatewayCreateConfig = PutGatewaysNameBody
export type GatewayUpdateConfig = GatewayBasicConfig<PutGatewaysNameBody>

export type GatewayListener = PostGatewaysNameListenersBody

/* AUTHENTICATION */
export type AuthenticationBuiltInDbConfig = AuthnBuiltinDbManual | AuthnBuiltinDbGenerated
export type AuthenticationConfig = GetAuthentication200Item & { id: string }
export type AuthnSettings = EmqxAuthnApiResponseAuthnSettings
export type NodeCacheConfig = AuthCacheConfig
export const PER_SECURITY_PROFILE =
  EmqxAuthnApiResponseAuthnSettingsIgnoreBackendFailures.per_security_profile
export type AuthenticationUserCreateRequest = EmqxAuthnApiRequestUserCreate
export type AuthenticationUserUpdateRequest = EmqxAuthnApiRequestUserUpdate
export type AuthenticationUserWithPassword = EmqxAuthnApiResponseUserWithPassword
export const PublicKeyOnMissingJWT = AuthnJwtPublicKeyOnMissingJwt

/* AUTHORIZATION */
export const AuthzRulePermission = EmqxAuthzApiMnesiaRuleItemPermission
export const AuthzRuleAction = EmqxAuthzApiMnesiaRuleItemAction
export type AuthzIgnoreBackendFailures = GetAuthorizationSettings200IgnoreBackendFailures
export type AuthzIgnoreRuleRenderFailures = GetAuthorizationSettings200IgnoreRuleRenderFailures

export type OverrideProperties<
  T,
  U extends Partial<Record<keyof T, unknown>> & {
    [Key in keyof U]: Key extends keyof T ? U[Key] : never
  },
> = Merge<T, U>

/* SSO */
export const SSOBackend = {
  ...SsoLdapBackend,
  ...SsoOidcBackend,
  ...DashboardSamlBackend,
} as const
export type SSOBackend = (typeof SSOBackend)[keyof typeof SSOBackend]
export type SSOConfig = NonNullable<DashboardSso[SSOBackend]>
export type LDAPForm = Omit<SsoLdap, 'ssl'> & { ssl?: SSL }
export type SAMLForm = DashboardSaml
export type OIDBForm = Omit<SsoOidc, 'ssl'> & { ssl?: SSL }
export const OIDCPreferredAuthMethods = SsoOidcPreferredAuthMethodsItem
export const OIDCProvider = SsoOidcProvider
export const OIDCNameVarSource = SsoOidcNameVarSource
export const OIDCRoleSource = SsoOidcRoleSource
export const OIDCNamespaceSource = SsoOidcNamespaceSource
export const OIDCClientJwksType = SsoClientFileJwksType
export type SSOLoginSuccessResponse = DashboardSsoLoginSuccessResponse
export type SSOMFASetupInfoRequest = DashboardSsoMfaMfaSetupInfoRequest
export type SSOMFASetupInfoResponse = DashboardSsoMfaMfaSetupInfoResponse
export type SSOMFASetupRequest = DashboardSsoMfaMfaSetupRequest
export type SSOMFAVerifyRequest = DashboardSsoMfaMfaVerifyRequest

/* CONF */
export type FileTransferConf = FileTransferFileTransfer
export type LogConf = EmqxLog
export type EmqxForceShutdown = EmqxForceShutdownType
export type SessionMaxSessionExpiryInterval = EmqxMqttMaxSessionExpiryInterval

/* AUDIT */
export type GetAuditParams = GetAuditParamsType
type AuditRequest = NonNullable<AuditAudit['http_request']>
export type AuditLogItem = Omit<AuditAudit, 'http_request'> & {
  http_request?: Omit<AuditRequest, 'body'> & {
    body?: AuditRequest['body'] | string
  }
}
export const AuditLogFrom = GetAuditFrom
export const AuditLogOperationResult = GetAuditOperationResult

/* MESSAGE VALIDATION */
export type SchemaValidation = SchemaValidationValidation
export type ReorderValidationParams = SchemaValidationHttpApiReorder
export type SchemaValidationMetrics = SchemaValidationHttpApiGetMetrics
export type SchemaValidationCheckItem = SchemaValidationValidationChecksItem
export const SchemaValidationFailureAction = SchemaValidationValidationFailureAction
export const SchemaValidationStrategy = SchemaValidationValidationStrategy
export const SchemaValidationLogLevel = SchemaValidationLogFailureLevel

/* MESSAGE TRANSFORM */
export type MessageTransform = OverrideProperties<
  MessageTransformationTransformation,
  {
    payload_decoder: { type: string; schema?: string; message_type?: string }
    payload_encoder: { type: string; schema?: string; message_type?: string }
  }
>
export type MessageTransformOperation = MessageTransformationOperation
export type TestMessageTransformData = MessageTransformationHttpApiDryrunTransformation
export const MessageTransformFailureAction = MessageTransformationTransformationFailureAction
export const MessageTransformLogLevel = MessageTransformationLogFailureLevel

/* HOT UPGRADE */
export type HotUpgradePackageUploadBody = PostRelupPackageUploadBody
export type NodeUpgradeData = RelupRunningStatus
export type HotUpgradePackage = RelupPackage
export type TypeNodeUpgradeStatus = TypeRelupRunningStatusStatus
export const NodeUpgradeStatus = RelupRunningStatusStatus

/* CLUSTER LINK */
export type ClusterLinkingForm = ClusterLink
export type CreatedClusterLinking = ClusterLinkLinkConfigResponse
export type ClusterLinkingMetrics = ClusterLinkLinkMetricsResponse
export type ClusterLinkingFormForUpdate = PutClusterLinksLinkNameBody

/* EXTERNAL SCHEMA REGISTRY */

export const ExternalSchemaType = {
  Confluent: SchemaRegistryConfluentSchemaRegistryType.confluent,
}
export type ExternalSchema = SchemaRegistryExternalRegistryApiCreateConfluentSchemaRegistry
export type ExternalSchemaMap = Record<string, Omit<ExternalSchema, 'name'>>

/* INTERNAL SCHEMA REGISTRY */
export type SchemaRegistryProtobufBundle = PostSchemaRegistryProtobufBundleBody
export const ProtobufBundleSourceType = SchemaRegistryProtobufBundleSourceType
export type SchemaRegistryDetail = GetSchemaRegistryName200
export type SchemaRegistryProtobufDetail = SchemaRegistryGetProtobuf

/* MONITOR */
export type OpenTelemetryE2EConfigs = OpentelemetryE2eTracingOptions
export type OpenTelemetryLogs = OpentelemetryOtelLogs
export type OpenTelemetryMetrics = OpentelemetryOtelMetrics
export type OpenTelemetryTraces = OpentelemetryOtelTraces

/* DASHBOARD */
export type User = DashboardUser
export const UserMFA = DashboardUserMfa
export type CurrentUser = GetCurrentUser200
export type CurrentUserPasswordUpdate = PostCurrentUserChangePwdBody
export type CurrentUserMFAUpdate = PostCurrentUserMfaBody

/*  CLUSTER */
export type ClusterInfo = GetCluster200

/* SCHEMA REGISTRY */
export type SchemaRegistryExternalHttp = SchemaRegistryPostExternalHttp
export type SchemaRegistryExternalHttpDetail = SchemaRegistryGetExternalHttp

/* MULTI-TENANCY */
export type NamespaceConfig = MtConfigOut

/* RULE */
export type RuleActionStatus = RuleEngineActionDetails

/* PLUGINS */
export type PluginHealthStatusObj = PluginsHealthStatus
export const PluginsHealthStatusVal = PluginsHealthStatusStatus
export type PluginHealthStatusValueType = ValueOf<typeof PluginsHealthStatusVal>

/* AI COMPLETION */
export type AIProviderForm = PostAiProvidersBody
export type PutAIProviderForm = PutAiProvidersNameBody
export const AIProviderType = AiAnthropicProviderType
export type AIProviderTypeValueType = AIProviderForm['type']
export type AnthropicCompletion = AiAnthropicCompletionProfile
export type OpenAICompletion = AiOpenaiCompletionProfile
export type DecisionsCompletion = AiOpenaiDecisionsCompletionProfile
export type AICompletionProfile = PostAiCompletionProfilesBody
export const AnthropicVersion = AiAnthropicProviderApiPutAnthropicVersion

/* MULTI-TENANCY */
export type GetNamespaceListParams = GetMtManagedNsListParams
export type NamespaceDetailItem = Merge<
  MtNsWithDetailsOut,
  {
    created_at: number
    config?: NamespaceConfig
  }
>

/* GATEWAY */
export type GatewayItem = EmqxGatewayApiGatewayOverview

export const SSLSessionTickets = EmqxListenerWssOptsSessionTickets
export const SSLHostnameCheck = EmqxSslClientOptsHostnameCheck

/* MESSAGE QUEUE */
export type MessageQueueRegular = MqMessageQueueRegularApiPost
export type MessageQueueLastValue = MqMessageQueueLastvalueApiPost
export type MessageQueue = MessageQueueRegular | MessageQueueLastValue
export type MessageQueueItem = GetQueues200Item
export type MessageQueueUpdate = PutQueueNameBody
export type MessageQueuePurgeParams = DeleteQueueNameMessagesParams
export type MessageQueueDispatchStrategy = MqMessageQueueRegularApiPostDispatchStrategy
export const MessageQueueDispatchStrategyValue = MqMessageQueueDispatchStrategyValue
export type MessageQueueConfig = MqApiConfigPut
export type MessageQueueLimits = MqMqIndividualLimits
export const MessageQueueFullPolicy = MqMqIndividualLimitsOnFull

/* LOG TRACE */
export type GetTraceContentParams = GetTraceNameLogParams
export type GetTraceContentResponse = GetTraceNameLog200

/* TOPIC METRICS */
export type TopicMetricCollection = TopicMetrics2CollectionView
export type TopicMetricCollectionCreate = TopicMetrics2CollectionCreate
export type TopicMetricCollectionMetrics = TopicMetrics2Metrics

/* TLS MANAGEMENT */
export type CertBundleOut = EmqxMgmtApiCertsBundleOut
export type CertBundleIn = EmqxMgmtApiCertsFilesIn
export type CertBundleInfo = Partial<Record<keyof CertBundleIn, { path: string }>>
export type NamespaceCertBundleInfo = CertBundleInfo
export type TrustedCaCertificate = EmqxMgmtApiCertsTrustedCertOut
export type TrustedCaAppendIn = EmqxMgmtApiCertsTrustsIn
export type TrustedCaAppendOut = EmqxMgmtApiCertsTrustsMergeOut
export type TrustedCaDeleteOut = EmqxMgmtApiCertsTrustsDeleteOut
export type ManagedCerts = EmqxManagedCerts
export type ManagedCertsServer = EmqxManagedCertsServer

/* MESSAGE STREAM */
export type MessageStreamConfig = StreamsApiConfigGet
export type MessageStreamItem = StreamsStreamRegularApiGet | StreamsStreamLastvalueApiGet
export type MessageStreamCreate = PostStreamsBody
export type MessageStreamUpdate = PutStreamNameBody
export type MessageStreamLimits = StreamsStreamIndividualLimits

/* A2A */
export type A2ACardListParams = GetA2aCardsListParams
export type A2AGetCardParams = GetA2aCardsCardOrgIdUnitIdAgentIdParams
export type A2ARegisterCardParams = PostA2aCardsCardOrgIdUnitIdAgentIdParams
export type A2ADeleteCardParams = DeleteA2aCardsCardOrgIdUnitIdAgentIdParams
export interface A2ACardOut extends A2aCardOutType {
  org_id: string
  unit_id: string
  agent_id: string
}
export type A2ARegisterCardIn = A2aRegisterCardInType

export type A2AConf = A2aRegistryA2aRegistry
