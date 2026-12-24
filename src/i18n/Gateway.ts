export default {
  name: {
    zh: '名称',
    en: 'Name',
  },
  status: {
    zh: '状态',
    en: 'Status',
  },
  runningStatus: {
    zh: '运行状态',
    en: 'Runtime Status',
  },
  notRunning: {
    zh: '未运行',
    en: 'Not Running',
  },
  connection: {
    zh: '连接',
    en: 'Connections',
  },
  currentConnection: {
    zh: '连接数',
    en: 'Current Connections',
  },
  listeners: {
    zh: '监听器',
    en: 'Listeners',
  },
  running: {
    zh: '已启用',
    en: 'Enabled',
  },
  stopped: {
    zh: '已停用',
    en: 'Disabled',
  },
  unloaded: {
    zh: '未初始化',
    en: 'Unloaded',
  },
  auth: {
    en: 'Authentication',
    zh: '接入认证',
  },
  clients: {
    zh: '客户端',
    en: 'Clients',
  },
  more: {
    zh: '更多',
    en: 'More',
  },
  enable: {
    zh: '启用',
    en: 'Enable',
  },
  disable: {
    zh: '停用',
    en: 'Disable',
  },
  addListener: {
    zh: '添加监听器',
    en: 'Add Listener',
  },
  editListener: {
    zh: '编辑监听器',
    en: 'Edit Listener',
  },
  disableListenerTip: {
    zh: '在禁用监听器后，监听器中的所有连接将被关闭，是否继续？',
    en: 'All connections in the listener will be closed after disabling the listener. Continue?',
  },
  addAuth: {
    en: 'Create Authentication',
    zh: '添加认证',
  },
  clientid: {
    zh: '客户端ID',
    en: 'Client ID',
  },
  username: {
    zh: '用户名',
    en: 'Username',
  },
  maxKeepalive: {
    zh: '最大心跳时间',
    en: 'Max Keepalive Time',
  },
  min: {
    en: 'Minute',
    zh: '分',
  },
  hour: {
    en: 'Hour',
    zh: '小时',
  },
  initial: {
    zh: '初始化',
    en: 'Initialize ',
  },
  basicConfig: {
    zh: '基础参数',
    en: 'Basic Configuration',
  },
  maxHeader: {
    zh: '最大 Header 数',
    en: 'Max Header',
  },
  maxHeaderLen: {
    zh: '单个 Header 最大长度',
    en: 'Max Each Header Length',
  },
  maxBodyLen: {
    zh: '最大 Body 长度',
    en: 'Max Body Length',
  },
  stompMaxTransactions: {
    zh: '最大并发事务数',
    en: 'Max Open Transactions',
  },
  stompMaxTransactionsDesc: {
    zh: '单个连接可同时打开的最大事务数。设为 0 时无法开启事务。',
    en: 'Maximum number of transactions that can be open at once per connection. A value of 0 prevents transactions from opening.',
  },
  stompMaxActionsPerTransaction: {
    zh: '单事务最大缓冲帧数',
    en: 'Max Buffered Frames per Transaction',
  },
  stompMaxActionsPerTransactionDesc: {
    zh: '单个事务可缓冲的最大帧数。设为 0 时无法缓冲帧。',
    en: 'Maximum number of frames buffered in a single transaction. A value of 0 prevents frames from being buffered.',
  },
  stompMaxRetainedBytes: {
    zh: '最大缓冲字节数',
    en: 'Max Buffered Bytes',
  },
  stompMaxRetainedBytesDesc: {
    zh: '单个连接中所有打开的事务合计可缓冲的最大字节数。设为 0 时没有字节缓冲额度。',
    en: 'Maximum total bytes buffered across all open transactions on a connection. A value of 0 gives the connection no byte budget.',
  },
  stompTransactionTimeout: {
    zh: '事务超时',
    en: 'Transaction Timeout',
  },
  stompTransactionTimeoutDesc: {
    zh: '事务在提交或中止前可保持打开的最长时间，必须大于零。',
    en: 'Maximum time a transaction can remain open before it is committed or aborted. Must be greater than zero.',
  },
  msgQueueLen: {
    zh: '最大消息队列长度',
    en: 'Max Message Queue Length',
  },
  maxRetryTimes: {
    zh: '最大重试次数',
    en: 'Max Retry Times',
  },
  retryInterval: {
    zh: '重试间隔',
    en: 'Retry Interval',
  },
  idleTime: {
    zh: '空闲超时时间',
    en: 'Idle Timeout',
  },
  useLog: {
    zh: '启用统计',
    en: 'Enable Statistics',
  },
  mountPoint: {
    zh: '挂载点',
    en: 'MountPoint',
  },
  mountPointDesc: {
    zh: `为客户端在 \`SUBSCRIBE\` 和 \`UNSUBSCRIBE\` 请求、\`PUBLISH\` 消息以及 Will Message（如果在 \`CONNECT\` 数据包中提供）中使用的主题添加静态或模板前缀（例如 \`n1/\` 或 \`{'$'}{'{'}username{'}'}/\`）。<br />
从发布到相应订阅的消息的主题中将移除此前缀。

支持的占位符包括：
- \`{'$'}{'{'}username{'}'}\`
- \`{'$'}{'{'}clientid{'}'}\`
- \`{'$'}{'{'}zone{'}'}\`
- \`{'$'}{'{'}client_attrs.NAME{'}'}\`

例如，使用 \`mountpoint="{'$'}{'{'}username{'}'}/"\` 时，用户名 \`u1\` 的客户端将出现以下情况：
- 客户端 SUBSCRIBE \`sensors/#\` -> 在代理中内部转换为 \`u1/sensors/#\`。
- 代理 PUBLISH \`u1/sensors/data\` -> 发送给客户端时变为 \`sensors/data\`。

前缀的挂载/卸载应用于：
- \`CONNECT\` 中的 Will
- \`PUBLISH\`
- \`SUBSCRIBE\`
- \`UNSUBSCRIBE\`

注意：挂载发生在**授权/ACL检查之后**。`,
    en: `Adds a static or templated prefix (e.g., \`n1/\` or \`{'$'}{'{'}username{'}'}/\`) to topics used by clients in \`SUBSCRIBE\` and \`UNSUBSCRIBE\` requests, \`PUBLISH\` messages, and Will Message (if supplied in the \`CONNECT\` packet).<br />
Removes this prefix from topics of messages published to the respective subscriptions.

The supported placeholders are:
- \`{'$'}{'{'}username{'}'}\`
- \`{'$'}{'{'}clientid{'}'}\`
- \`{'$'}{'{'}zone{'}'}\`
- \`{'$'}{'{'}client_attrs.NAME{'}'}\`

For example, with \`mountpoint="{'$'}{'{'}username{'}'}/"\`, a client using \`u1\` as username will have:
- Client SUBSCRIBE \`sensors/#\` -> \`u1/sensors/#\` internally in the broker.
- Broker PUBLISH \`u1/sensors/data\` -> \`sensors/data\` sent to the client.

The prefix mount/unmount is applied to:
- Will in \`CONNECT\`
- \`PUBLISH\`
- \`SUBSCRIBE\`
- \`UNSUBSCRIBE\`

Note: mounting occurs **after authorization/ACL checks**.`,
  },
  lType: {
    zh: '类型',
    en: 'Type',
  },
  lAddress: {
    zh: '监听地址',
    en: 'Bind',
  },
  listenerBindDetails: {
    zh: '查看实际监听地址',
    en: 'View effective listener addresses',
  },
  configuredBind: {
    zh: '配置地址',
    en: 'Configured bind',
  },
  effectiveListenerAddress: {
    zh: '生效地址',
    en: 'Effective address',
  },
  listenerAddressSource: {
    zh: '地址来源',
    en: 'Resolution source',
  },
  listenerResponseNodeAddress: {
    zh: '仅显示当前节点的解析结果。',
    en: 'Resolved address for the current node only.',
  },
  listenerAllInterfaces: {
    zh: '{address}（所有网络接口）',
    en: '{address} (all network interfaces)',
  },
  listenerAllInterfacesWithPort: {
    zh: '所有网络接口，端口 {port}',
    en: 'All network interfaces, port {port}',
  },
  listenerAddressFromBind: {
    zh: '显式配置',
    en: 'Explicit bind',
  },
  listenerAddressFromNodename: {
    zh: '节点名称',
    en: 'Node name',
  },
  listenerAddressDefaultRule: {
    zh: '默认监听地址',
    en: 'Default listener address',
  },
  listenerAddressFromDefault: {
    zh: '默认监听地址（{source}）',
    en: 'Default listener address ({source})',
  },
  lMaxConn: {
    zh: '最大连接数',
    en: 'Max Connections',
  },
  clientAuth: {
    zh: '配置客户端接入认证',
    en: 'Client authentication',
  },
  clientAuthDesc: {
    zh: '您可以在启用网关之后，进入详情页面进行配置。配置并启用客户端认证后未通过认证的客户端无法连接到集群中。',
    en: 'You can configure authentication after enable the gateway.When client authentication is enabled, clients that fail to pass authentication cannot connect to the cluster.',
  },
  jt808AuthDesc: {
    zh: 'JT/T 808 通过设备注册中心进行认证，请在**基础参数** -> **注册 URL** 中进行配置。',
    en: 'JT/T 808 certification is conducted through the Device Registration Center. Please configure it in the **Basic Configuration** -> **Registry URL**.',
  },
  predefinedTopic: {
    zh: '预设 Topic 列表',
    en: 'Predefined Topic List',
  },
  broadcast: {
    zh: '开启广播',
    en: 'Enable Broadcast',
  },
  qos3: {
    zh: '启用 QoS3',
    en: 'Enable QoS3',
  },
  connectionRequire: {
    zh: '连接模式',
    en: 'Connection Required',
  },
  connectionRequireDesc: {
    zh: '连接模式是非标准的特性。启用连接模式时，客户端**必须**管理连接资源的创建、认证和保活。选择为 false 则表示客户端对管理连接资源是可选的，支持不创建连接资源，直接进行消息发布和订阅。',
    en: `Connection Required is a non-standard feature. When Connection Required is enabled, the client **must** manage the creation, authentication, and keep-alive of connection resources. Selecting false means that the client is optional for managing connection resources and supports not creating connection resources directly for message publishing and subscription.`,
  },
  heartbeat: {
    zh: '心跳间隔',
    en: 'Heartbeat',
  },
  notifyType: {
    zh: '通知类型',
    en: 'Notification Message Type',
  },
  subQos: {
    zh: '订阅 QoS',
    en: 'Subscribe QoS',
  },
  pubQos: {
    zh: '发布 QoS',
    en: 'Publish QoS',
  },
  resDirectory: {
    en: 'Resource Definition Files Directory',
    zh: '资源定义文件目录',
  },
  qmodewindow: {
    zh: 'QMode 接收窗口',
    en: 'QMode Time Window',
  },
  minLifetime: {
    en: 'Minimum Lifetime',
    zh: '最小心跳时间',
  },
  maxLifetime: {
    en: 'Maximum Lifetime',
    zh: '最大心跳时间',
  },
  aObserve: {
    zh: '自动订阅 (Auto Observe)',
    en: 'Auto Observe',
  },
  aObserveModeDisabled: {
    zh: '禁用',
    en: 'Disabled',
  },
  aObserveModeAll: {
    zh: '启用并观察所有上报对象',
    en: 'Enable and observe all reported objects',
  },
  aObserveModeCustom: {
    zh: '启用并指定观察对象列表',
    en: 'Enable and specify object list',
  },
  aObservePaths: {
    zh: '对象路径',
    en: 'Object Paths',
  },
  aObservePathPlaceholder: {
    zh: '例如: /3/0，输入对象路径后按回车添加，点击标签可删除',
    en: 'e.g., /3/0, press Enter to add a path, click tag to remove',
  },
  updateStrategy: {
    zh: 'Update 消息策略',
    en: 'Update Message Strategy',
  },
  trCommand: {
    zh: '下行命令',
    en: 'Command',
  },
  trResponse: {
    zh: '应答消息',
    en: 'Response',
  },
  trNotify: {
    zh: '通知消息',
    en: 'Notify',
  },
  trRegister: {
    zh: '注册事件',
    en: 'Register',
  },
  trUpdate: {
    zh: '更新事件',
    en: 'Update',
  },
  maxConnRate: {
    zh: '最大连接速率（监听器）',
    en: 'Max Connection Rate (Listener)',
  },
  maxConnBurst: {
    zh: '最大连接突发速率（监听器）',
    en: 'Max Connection Burst (Listener)',
  },
  maxConnBurstDesc: {
    zh: '在突发情况下当前监听器可以接受的最大连接数量；为空时表示不限制。\n\n例如：`10000/60m` 表示在 60 分钟内，允许接受最多 10000 个连接。',
    en: 'The maximum number of connections that can be accepted in a burst by the current listener; empty means no limit.\n\nFor example: `10000/60m` means allowing up to 10000 connections in 60 minutes.',
  },
  maxMsgPubRate: {
    zh: '最大消息发布速率（单客户端）',
    en: 'Max Message Publishing Rate (Per Client)',
  },
  maxMsgPubBurst: {
    zh: '最大消息发布突发速率（单客户端）',
    en: 'Max Message Publishing Burst (Per Client)',
  },
  maxMsgPubTraffic: {
    zh: '最大消息发布流量（单客户端）',
    en: 'Max Message Publishing Traffic (Per Client)',
  },
  maxMsgPubTrafficBurst: {
    zh: '最大消息发布流量突发速率（单客户端）',
    en: 'Max Message Publishing Traffic Burst (Per Client)',
  },
  maxMsgDeliveryRate: {
    zh: '最大消息投递速率（单客户端）',
    en: 'Max Message Delivery Rate (Per Client)',
  },
  maxMsgDeliveryBurst: {
    zh: '最大消息投递突发速率（单客户端）',
    en: 'Max Message Delivery Burst (Per Client)',
  },
  maxMsgDeliveryTraffic: {
    zh: '最大消息投递流量（单客户端）',
    en: 'Max Message Delivery Traffic (Per Client)',
  },
  maxMsgDeliveryTrafficBurst: {
    zh: '最大消息投递流量突发速率（单客户端）',
    en: 'Max Message Delivery Traffic Burst (Per Client)',
  },
  maxConn: {
    zh: '最大连接数',
    en: 'Max Connections',
  },
  sendTimeout: {
    zh: '发送超时时间',
    en: 'Send Timeout',
  },
  sendTimeoutClose: {
    zh: '关闭发送超时连接',
    en: 'Send Timeout Close',
  },
  sslversion: {
    zh: 'SSL 版本',
    en: 'SSL Versions',
  },
  ciphers: {
    zh: '加密套件',
    en: 'Cipher Suites',
  },
  ciphersDesc: {
    zh: '此配置包含TLS密码套件列表，用逗号分隔。例如：<code>TLS_AES_256_GCM_SHA384,TLS_AES_128_GCM_SHA256</code>。密码套件的选择影响数据加密的安全性和性能。使用OpenSSL格式的名称。注意：部分密码套件只与特定TLS版本（`tlsv1.1`, `tlsv1.2`, `tlsv1.3`）兼容。不兼容的套件将被忽略。例如，如果<code>versions</code>只配置为<code>tlsv1.3</code>，其他版本的密码套件设置将无效。PSK密码套件不支持tlsv1.3；如果使用PSK，应禁用<code>tlsv1.3</code>。PSK套件示例： <code>RSA-PSK-AES256-GCM-SHA384,...</code>',
    en: 'This configuration contains a list of TLS cipher suites, separated by commas. Example: <code>TLS_AES_256_GCM_SHA384,TLS_AES_128_GCM_SHA256</code>. The choice of cipher suites affects data encryption security and performance. Use OpenSSL format for names. Note: Some suites are only compatible with specific TLS versions (`tlsv1.1`, `tlsv1.2`, `tlsv1.3`), and incompatible ones will be ignored. For instance, setting cipher suites for other versions has no effect if <code>versions</code> is configured only for <code>tlsv1.3</code>. PSK cipher suites do not support tlsv1.3; disable <code>tlsv1.3</code> if using PSK. PSK suite examples: <code>RSA-PSK-AES256-GCM-SHA384,...</code>',
  },
  dtlsversion: {
    zh: 'DTLS 版本',
    en: 'DTLS Versions',
  },
  sendBuf: {
    zh: '发送缓冲区大小',
    en: 'Send Buffer',
  },
  recBuf: {
    zh: '接收缓冲区大小',
    en: 'Receive Buffer',
  },
  endpointName: {
    zh: 'EndPoint Name',
    en: 'EndPoint Name',
  },
  ipaddress: {
    zh: 'IP 地址',
    en: 'IP Address',
  },
  connectedAt: {
    //no doubt
    zh: '注册时间',
    en: 'Registered At',
  },
  lifetime: {
    zh: 'LifeTime',
    en: 'LifeTime',
  },
  alreadyLoad: {
    zh: '此网关已经初始化',
    en: 'This gateway is already loaded',
  },
  grpcListener: {
    zh: 'gRPC 监听',
    en: 'gRPC ConnectionAdapter',
  },
  grpcConnection: {
    zh: 'gRPC 连接',
    en: 'gRPC ConnectionHandler',
  },
  noAuthTips: {
    zh: '如需对接入的客户端进行身份认证，请先添加认证，配置并启用客户端认证后未通过认证的客户端将无法连接到集群中。',
    en: 'To authenticate the client, please add authentication first. After configuring and enabling client authentication, clients that fail to pass authentication will not be able to connect to the cluster.',
  },
  missinggRPCTLSFile: {
    zh: '缺少 gRPC 监听的 Cert 或 Key 内容',
    en: 'Missing Cert or Key content for gRPC ConnectionAdapter',
  },
  setup: {
    zh: '配置',
    en: 'Setup',
  },
  updateGatewayListenerTip: {
    zh: '更新监听器会导致已有连接断开，继续？',
    en: 'Updating the listener will cause existing connections to be disconnected. Continue?',
  },
  settings: {
    zh: '设置',
    en: 'Settings',
  },
  disableGatewayTip: {
    zh: '禁用网关将导致通过此网关接入的连接全部断开，继续？',
    en: 'Disabling the gateway will cause all connections accessed through this gateway to be disconnected. Continue?',
  },
  failIfNoPeerCert: {
    zh: '强制验证对端证书',
    en: 'Force Verify Peer Certificate',
  },
  SSLdepth: {
    zh: 'CA 证书深度',
    en: 'CACert Depth',
  },
  SSLPassword: {
    zh: '密钥文件密码',
    en: 'Key File Passphrase',
  },
  enableOcspStapling: {
    zh: '启用 OCSP Stapling',
    en: 'Enable OCSP Stapling',
  },
  responderUrl: {
    zh: 'OCSP 服务器地址',
    en: 'OCSP Responder URL',
  },
  issuerPem: {
    zh: 'OCSP 签发者证书',
    en: 'OCSP Issuer Certificate',
  },
  refreshInterval: {
    zh: 'OCSP 刷新间隔',
    en: 'OCSP Refresh Interval',
  },
  refreshHttpTimeout: {
    zh: 'OCSP 刷新 HTTP 超时时间',
    en: 'OCSP Refresh HTTP Timeout',
  },
  enableCrlCheck: {
    en: 'Enable CRL Check',
    zh: '启用 CRL 检查',
  },
  showLimiter: {
    zh: '速率限制',
    en: 'Limiter',
  },
  showLimiterDesc: {
    zh: '速率限制为可选配置。默认空白值表示未开启限制。设置具体数值来启用限制，如需关闭已开启的限制，请将其值设为 `infinity`。',
    en: 'Rate limiting is optional. Default empty values indicate that limits are not enabled. Set specific numeric values to enable limits, or set to `infinity` to disable enabled limits.',
  },
  customConfig: {
    zh: '自定义配置',
    en: 'Custom Configuration',
  },
  customConfigDescription: {
    zh: '使用 Hocon 配置更多监听器参数。',
    en: 'Use hocon to configure more listener parameters.',
  },
  healthCheck: {
    zh: '健康检查',
    en: 'Health Check',
  },
  healthCheckDesc: {
    zh: '健康检查请求内容',
    en: 'Health Check Request Content',
  },
  healthCheckResponse: {
    zh: '健康检查响应',
    en: 'Health Check Response',
  },
  healthCheckResponseDesc: {
    zh: '健康检查响应内容',
    en: 'Health Check Response Content',
  },
  tcpKeepaliveDesc: {
    zh: "接受三个参数，格式为 'Idle,Interval,Probes'：<br />- Idle：空闲时长阈值（秒），超过该时长后开始发送 keepalive 探测包（Linux 默认值：7200）<br />- Interval：连续探测包之间的时间间隔（秒）（Linux 默认值：75）<br />- Probes：允许的最大连续未响应探测次数，超过此值将终止连接（Linux 默认值：9）<br />示例 `240,30,5` 表示连接空闲 240 秒后启动 keepalive 探测，每 30 秒发送一次探测包，连续 5 次探测未收到响应则终止连接<br />默认值：`none`（禁用 keepalive）<br />",
    en: "Accepts three parameters in the format 'Idle,Interval,Probes':<br />- Idle: The number of seconds a connection needs to be idle before the server begins to send out keep-alive probes (Linux default 7200).<br />- Interval: The number of seconds between TCP keep-alive probes (Linux default 75).<br />- Probes: The maximum number of TCP keep-alive probes to send before giving up and killing the connection if no response is obtained from the other end (Linux default 9).<br />For example `240,30,5` means: EMQX should start sending TCP keepalive probes after the connection is in idle for 240 seconds, and the probes are sent every 30 seconds until a response is received from the MQTT client, if it misses 5 consecutive responses, EMQX should close the connection.<br />Default: `none` (keepalive disabled)<br />",
  },
  nolinger: {
    zh: '连接关闭模式（nolinger）',
    en: 'nolinger',
  },
  nolingerDesc: {
    zh: '启用后，将设置 `SO_LINGER` 标志为 `(onoff=1, linger=0)`，TCP 连接通过发送 TCP-RST 包立即关闭，丢弃所有未发送的数据，跳过 TCP 正常关闭的状态流转（CLOSE_WAIT、FIN_WAIT、TIME_WAIT）',
    en: 'When enabled, `SO_LINGER` flag is set as `(onoff=1, linger=0)`, which means the TCP socket is to be closed immediately by sending a TCP-RST packet, discarding any unsent data and skipping the graceful close steps, including CLOSE_WAIT, FIN_WAIT, and TIME_WAIT.',
  },
  maxLenOfFrame: {
    zh: '最大帧长度',
    en: 'Max Length of Frame',
  },
  parseUnknownMessage: {
    zh: '解析未知消息 ID',
    en: 'Parse Unknown Message IDs',
  },
  parseUnknownMessageDesc: {
    zh: '是否处理并转发未识别的消息 ID。开启后，未识别的消息 ID 会被处理，其消息体将以 Base64 编码并转发；关闭后，收到未识别的消息 ID 时将返回错误并记录日志。',
    en: 'Whether to process and forward unrecognized Message IDs. When enabled, unrecognized Message IDs are processed and their body is Base64-encoded then forwarded. When disabled, an error is reported and logged upon receiving an unrecognized Message ID.',
  },
  stringEncoding: {
    zh: '字符串编码',
    en: 'String Encoding',
  },
  stringEncodingDesc: {
    zh: `JT/T 808 报文中的 STRING 类型字段编码。<br/>
- <code>utf8</code>：字符串被视为 UTF-8 编码（默认行为）。<br/>
- <code>gbk</code>：字符串被视为 GBK 编码，根据 JT/T 808 规范转换为/从 UTF-8 用于 MQTT 负载。<br/>

注意：MQTT 负载始终使用 UTF-8 编码，无论此设置如何。如果中文文本出现乱码（Mojibake），请设置为 <code>gbk</code>。`,
    en: `Character encoding for STRING type fields on the JT/T 808 wire protocol.<br/>
- <code>utf8</code>: Strings are treated as UTF-8 encoded (legacy behavior, default).<br/>
- <code>gbk</code>: Strings are treated as GBK encoded per JT/T 808 specification; converted to/from UTF-8 for MQTT payloads.<br/>

Note: MQTT payloads always use UTF-8 regardless of this setting. Set to <code>gbk</code> if Chinese text appears garbled (Mojibake).`,
  },
  allowAnonymous: {
    zh: '允许匿名',
    en: 'Allow Anonymous',
  },
  registry: {
    zh: '注册 URL',
    en: 'Registry URL',
  },
  registryDesc: {
    zh: 'JT/T 808 设备注册中心。如果 `allow_anonymous=false`，则必填。当网关收到 JT/T 808 注册报文后，会将注册消息以 HTTP 请求的方式发往该地址。',
    en: 'The JT/T 808 device registry central. It is necessary if `allow_anonymous=false`. When the gateway receives a JT/T 808 registration message, it will send the registration message to this address as an HTTP request.',
  },
  registryRequired: {
    zh: '请输入注册 URL',
    en: 'Registry URL is required',
  },
  authenticationUrl: {
    zh: '鉴权 URL',
    en: 'Authentication URL',
  },
  authenticationUrlDesc: {
    zh: 'JT/T 808 设备鉴权中心。如果 `allow_anonymous=false`，则必填。当网关收到 JT/T 808 鉴权报文后，会将鉴权消息以 HTTP 请求的方式发往该地址。',
    en: 'The JT/T 808 device authentication center. It is necessary if `allow_anonymous=false`. When the gateway receives a JT/T 808 authentication message, it will send the authentication message to this address as an HTTP request.',
  },
  authenticationRequired: {
    zh: '请输入认证 URL',
    en: 'Authentication URL is required',
  },
  upTopic: {
    zh: '上行主题',
    en: 'Up Topic',
  },
  dnTopic: {
    zh: '下行主题',
    en: 'Down Topic',
  },
  ignoreUnsupportedFrames: {
    zh: '忽略不支持的帧',
    en: 'Ignore Unsupported Frames',
  },
  ignoreUnsupportedFramesDesc: {
    zh: '是否忽略不支持的帧。设置为 `true` 时，不支持的帧将被记录并忽略；设置为 `false` 时，网关在收到不支持的帧时将断开客户端连接。默认值为 `true`。',
    en: 'Whether to ignore unsupported frames. When set to `true`, unsupported frames will be logged and ignored; when set to `false`, the gateway will disconnect the client when receiving an unsupported frame. The default value is `true`.',
  },
  defaultHeartbeatInterval: {
    zh: '默认心跳间隔',
    en: 'Default Heartbeat Interval',
  },
  heartbeatCheckingTimesBackoff: {
    zh: '心跳定时器检查退避',
    en: 'Heartbeat Timer Check Backoff',
  },
  heartbeatCheckingTimesBackoffDesc: {
    zh: '设置心跳定时器用于检查客户端心跳时的，最大退避倍数；0 表示不退避；1 表示在原间隔上允许额外一个周期，即允许 1 个周期中无心跳产生。',
    en: 'Set the maximum backoff factor for the heartbeat timer to check the client heartbeat; 0 means no backoff; 1 means an additional cycle is allowed on the original interval, that is, no heartbeat is allowed to be generated in 1 cycle.',
  },
  upstream: {
    zh: '上行数据流',
    en: 'Upstream',
  },
  upstreamTopic: {
    zh: '主题',
    en: 'Topic',
  },
  topicOverrideMapping: {
    zh: '主题映射',
    en: 'Topic Override Mapping',
  },
  upstreamReplyTopic: {
    zh: '回复主题',
    en: 'Reply Topic',
  },
  upstreamErrorTopic: {
    zh: '错误主题',
    en: 'Error Topic',
  },
  dnstream: {
    zh: '下行数据流',
    en: 'Downstream',
  },
  dnstreamTopic: {
    zh: '主题',
    en: 'Topic',
  },
  dnstreamMaxMqueueLen: {
    zh: '最大消息队列长度',
    en: 'Max Message Queue Length',
  },
  messageFormatChecking: {
    zh: '消息格式检查',
    en: 'Message Format Checking',
  },
  jsonSchemaDir: {
    zh: 'JSON Schema 文件目录',
    en: 'JSON Schema Directory',
  },
  jsonSchemaIdPrefix: {
    zh: 'JSON Schema ID 前缀',
    en: 'JSON Schema ID Prefix',
  },
  serverId: {
    zh: '服务 ID',
    en: 'Server ID',
  },
  serverName: {
    zh: '服务名称',
    en: 'Server Name',
  },
  heartbeatWaitTimeout: {
    zh: '心跳超时阈值',
    en: 'Heartbeat Timeout Threshold',
  },
  clientInfoOverride: {
    zh: '客户端信息覆盖',
    en: 'Client Info Override',
  },
  clientInfoOverrideUsernameDesc: {
    zh: "配置网关如何提取客户端的用户名，支持固定字符串和占位符语法。例如 `bar` 即所有客户端使用的用户名为 `bar`；如 `foo-${'{'}Packet.user{'}'}` 即表示使用连接报文的 `user` 字段进行拼接。支持占位符有 `${'{'}Packet{'}'}`, `${'{'}ConnInfo{'}'}`。",
    en: "Configure how the gateway extracts the client username. Supports fixed strings and placeholder syntax. For example, `bar` means all clients use `bar` as the username; `foo-${'{'}Packet.user{'}'}` means the `user` field from the CONNECT packet is used for concatenation. Supported placeholders: `${'{'}Packet{'}'}`, `${'{'}ConnInfo{'}'}`.",
  },
  clientInfoOverridePasswordDesc: {
    zh: "配置网关如何提取客户端的密码字段，支持固定字符串和占位符语法。例如 `bar` 即所有客户端使用的密码为 `bar`；如 `foo-${'{'}Packet.pass{'}'}` 即表示使用连接报文的 `pass` 字段进行拼接。支持占位符有 `${'{'}Packet{'}'}`, `${'{'}ConnInfo{'}'}`。",
    en: "Configure how the gateway extracts the client password. Supports fixed strings and placeholder syntax. For example, `bar` means all clients use `bar` as the password; `foo-${'{'}Packet.pass{'}'}` means the `pass` field from the CONNECT packet is used for concatenation. Supported placeholders: `${'{'}Packet{'}'}`, `${'{'}ConnInfo{'}'}`.",
  },
  clientInfoOverrideClientIdDesc: {
    zh: '配置网关如何提取客户端的客户端 ID 字段，支持固定字符串和占位符语法。默认为网关随机生成。',
    en: 'Configure how the gateway extracts the client ID field. Supports fixed strings and placeholder syntax. By default, the gateway generates a random client ID.',
  },
  maxPayloadSizeDesc: {
    zh: 'NATS PUB/HPUB 消息的 Payload 最大字节数',
    en: 'The maximum number of bytes of Payload allowed per NATS PUB/HPUB message.',
  },
  maxControlLine: {
    zh: '最大控制行长度',
    en: 'Max Control Line Length',
  },
  maxControlLineDesc: {
    zh: 'NATS 协议控制行的最大字节数，不计入行尾的 CRLF。',
    en: 'The maximum length of a NATS protocol control line in bytes, excluding the trailing CRLF.',
  },
  tcpBackendDesc: {
    zh: `指示监听器应使用哪个 TCP 后端。

- \`gen_tcp\`：标准后端，自 EMQX 5.0 版本起使用。

- \`socket\`：实验性后端，旨在提升消息延迟和计算资源利用率。
    注意，使用此后端时，部分 \`tcp_options\` 设置将无效，例如：\`high_watermark\` 和 \`send_timeout_close\`。

更改后端需要重启监听器，这将断开其所有活动连接。`,
    en: `Indicates which TCP backend should be used by the listener.

- \`gen_tcp\`: Standard backend, in use since EMQX 5.0 release.

- \`socket\`: Experimental backend, looking to improve message latency and compute resource usage.
    Note that some \`tcp_options\` settings will have no effect when using this backend, e.g.: \`high_watermark\` and \`send_timeout_close\`.
    
Changing the backend require restarting the listener, which will terminate all its active connections.`,
  },
  blockwiseTransfer: {
    zh: '块传输配置',
    en: 'Block-wise Transfer Configuration',
  },
  blockwiseEnable: {
    zh: '启用块传输',
    en: 'Enable Block-wise Transfer',
  },
  blockwiseEnableDesc: {
    zh: '启用或禁用 CoAP 块传输功能。启用后，支持将大型负载分割为多个小块进行传输，适用于资源受限的设备。',
    en: 'Enable or disable CoAP block-wise transfer. When enabled, large payloads can be split into multiple small blocks for transmission, suitable for resource-constrained devices.',
  },
  maxBlockSize: {
    zh: '最大块大小',
    en: 'Max Block Size',
  },
  maxBodySize: {
    zh: '最大消息体大小',
    en: 'Max Body Size',
  },
  maxConcurrentExchanges: {
    zh: '最大并发交换数',
    en: 'Max Concurrent Exchanges',
  },
  maxConcurrentExchangesDesc: {
    zh: '每个客户端会话保留的块传输交换数量上限。达到上限时，新的上传返回 4.29，下行通知或命令等待可用容量。',
    en: 'Maximum number of block-wise exchanges retained per client session. When the limit is reached, new uploads receive 4.29, and downlink notifications or commands wait for available capacity.',
  },
  maxTotalSize: {
    zh: '最大保留负载总大小',
    en: 'Max Total Retained Payload Size',
  },
  maxTotalSizeDesc: {
    zh: '每个客户端会话中块传输保留的负载总大小上限。达到上限时，上传返回 4.13，可在容量释放后发送的下行通知或命令进入等待队列。',
    en: 'Maximum total payload size retained by block-wise exchanges per client session. When the limit is reached, uploads receive 4.13, and downlink notifications or commands are queued if they can fit after capacity is released.',
  },
  exchangeLifetime: {
    zh: '交换生存期',
    en: 'Exchange Lifetime',
  },
  internalAuthn: {
    zh: '内部认证',
    en: 'Internal Authentication',
  },
  internalAuthnDesc: {
    zh: 'NATS 客户端的内部认证方式。各方式按顺序依次尝试，首次匹配成功后停止。',
    en: 'Internal authentication methods for NATS clients. Methods are evaluated in order and stop at the first successful match.',
  },
  internalAuthnType: {
    zh: '认证类型',
    en: 'Authentication Type',
  },
  noAuthn: {
    zh: '无',
    en: 'None',
  },
  nkeys: {
    zh: 'NKey 列表',
    en: 'NKeys',
  },
  nkeysRequired: {
    zh: '请至少配置一个允许的 NKEY 公钥',
    en: 'Please configure at least one allowed NKEY public key',
  },
  nkeysDesc: {
    zh: '允许的 NKEY 公钥列表（NATS nkey 以 `U...` 开头）。配置后，仅持有匹配 NKEY 的客户端可连接，通过签名挑战/响应认证。',
    en: 'Allowed NKEY public keys (NATS nkey starting with `U...`). When configured, only clients with matching NKEYs can connect. Authentication is performed via signed challenge/response.',
  },
  nkey: {
    zh: '允许的 NKEY 公钥',
    en: 'Allowed NKEY Public Key',
  },
  trustedOperators: {
    zh: '受信操作者',
    en: 'Trusted Operators',
  },
  trustedOperatorsRequired: {
    zh: '请至少配置一个受信操作者公钥',
    en: 'Please configure at least one trusted operator public key',
  },
  trustedOperatorsDesc: {
    zh: '受信操作者公钥列表。解析器仅接受能通过这些操作者验证的账户 JWT。',
    en: 'A list of trusted operator public keys. The resolver only accepts account JWTs that can be validated by these operators.',
  },
  operatorPublicKey: {
    zh: '操作者公钥',
    en: 'Operator Public Key',
  },
  resolverType: {
    zh: '解析器类型',
    en: 'Resolver Type',
  },
  resolverPreload: {
    zh: 'JWT 预加载',
    en: 'JWT Resolver Preload',
  },
  resolverPreloadRequired: {
    zh: '请至少配置一个预加载的 JWT',
    en: 'Please configure at least one preloaded JWT',
  },
  resolverPreloadDesc: {
    zh: '预加载的账户 JWT 条目，供内存解析器使用。',
    en: 'Preloaded account JWT entries for the memory resolver.',
  },
  tokenDesc: {
    zh: '认证令牌。可与用户名/密码认证同时配置。',
    en: 'Authentication Token. Token authentication and username/password authentication can be configured simultaneously.',
  },
  jwtToken: {
    zh: 'JWT',
    en: 'JWT',
  },
  pubkey: {
    zh: '公钥',
    en: 'Public Key',
  },
  addAuthn: {
    zh: '添加认证方式',
    en: 'Add Authentication Method',
  },
}
