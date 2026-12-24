export type PostListenersIdStop400Code =
  (typeof PostListenersIdStop400Code)[keyof typeof PostListenersIdStop400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostListenersIdStop400Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostListenersIdStop400 = {
  code?: PostListenersIdStop400Code
  message?: string
}

export type PostListenersIdStart400Code =
  (typeof PostListenersIdStart400Code)[keyof typeof PostListenersIdStart400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostListenersIdStart400Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostListenersIdStart400 = {
  code?: PostListenersIdStart400Code
  message?: string
}

export type PostListenersIdRestart400Code =
  (typeof PostListenersIdRestart400Code)[keyof typeof PostListenersIdRestart400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostListenersIdRestart400Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostListenersIdRestart400 = {
  code?: PostListenersIdRestart400Code
  message?: string
}

export type PutListenersId404Code =
  (typeof PutListenersId404Code)[keyof typeof PutListenersId404Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PutListenersId404Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PutListenersId404 = {
  code?: PutListenersId404Code
  message?: string
}

export type PutListenersId400Code =
  (typeof PutListenersId400Code)[keyof typeof PutListenersId400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PutListenersId400Code = {
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PutListenersId400 = {
  code?: PutListenersId400Code
  message?: string
}

export type PutListenersId200 =
  | ListenersQuicRequiredBind
  | ListenersSslRequiredBind
  | ListenersTcpRequiredBind
  | ListenersWsRequiredBind
  | ListenersWssRequiredBind

export type PutListenersIdBody =
  | ListenersQuicNotRequiredBind
  | ListenersSslNotRequiredBind
  | ListenersTcpNotRequiredBind
  | ListenersWsNotRequiredBind
  | ListenersWssNotRequiredBind

export type PostListenersId400Code =
  (typeof PostListenersId400Code)[keyof typeof PostListenersId400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostListenersId400Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostListenersId400 = {
  code?: PostListenersId400Code
  message?: string
}

export type PostListenersId200 =
  | ListenersQuicRequiredBind
  | ListenersSslRequiredBind
  | ListenersTcpRequiredBind
  | ListenersWsRequiredBind
  | ListenersWssRequiredBind

export type PostListenersIdBody =
  | ListenersQuicRequiredBind
  | ListenersSslRequiredBind
  | ListenersTcpRequiredBind
  | ListenersWsRequiredBind
  | ListenersWssRequiredBind

export type GetListenersId404Code =
  (typeof GetListenersId404Code)[keyof typeof GetListenersId404Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetListenersId404Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type GetListenersId404 = {
  code?: GetListenersId404Code
  message?: string
}

export type GetListenersId200 =
  | ListenersQuicRequiredBind
  | ListenersSslRequiredBind
  | ListenersTcpRequiredBind
  | ListenersWsRequiredBind
  | ListenersWssRequiredBind

export type DeleteListenersId404Code =
  (typeof DeleteListenersId404Code)[keyof typeof DeleteListenersId404Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const DeleteListenersId404Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
} as const

export type DeleteListenersId404 = {
  code?: DeleteListenersId404Code
  message?: string
}

export type PostListeners400Code = (typeof PostListeners400Code)[keyof typeof PostListeners400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PostListeners400Code = {
  BAD_LISTENER_ID: 'BAD_LISTENER_ID',
  BAD_REQUEST: 'BAD_REQUEST',
} as const

export type PostListeners400 = {
  code?: PostListeners400Code
  message?: string
}

export type PostListeners200 =
  | ListenersQuicRequiredBind
  | ListenersSslRequiredBind
  | ListenersTcpRequiredBind
  | ListenersWsRequiredBind
  | ListenersWssRequiredBind

export type PostListenersBody =
  | ListenersWithNameQuicRequiredBind
  | ListenersWithNameSslRequiredBind
  | ListenersWithNameTcpRequiredBind
  | ListenersWithNameWsRequiredBind
  | ListenersWithNameWssRequiredBind

export type GetListenersType = (typeof GetListenersType)[keyof typeof GetListenersType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetListenersType = {
  quic: 'quic',
  ssl: 'ssl',
  tcp: 'tcp',
  ws: 'ws',
  wss: 'wss',
} as const

export type GetListenersParams = {
  type?: GetListenersType
}

export type ListenersWssRequiredBindType =
  (typeof ListenersWssRequiredBindType)[keyof typeof ListenersWssRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWssRequiredBindType = {
  wss: 'wss',
} as const

export type ListenersWssRequiredBindMaxConnections = 'infinity' | number

export type ListenersWssRequiredBindEnableAuthn =
  (typeof ListenersWssRequiredBindEnableAuthn)[keyof typeof ListenersWssRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWssRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWssRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWssRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWssRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerWssOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWssRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWssNotRequiredBindType =
  (typeof ListenersWssNotRequiredBindType)[keyof typeof ListenersWssNotRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWssNotRequiredBindType = {
  wss: 'wss',
} as const

export type ListenersWssNotRequiredBindMaxConnections = 'infinity' | number

export type ListenersWssNotRequiredBindEnableAuthn =
  (typeof ListenersWssNotRequiredBindEnableAuthn)[keyof typeof ListenersWssNotRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWssNotRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWssNotRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind?: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWssNotRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWssNotRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerWssOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWssNotRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWsRequiredBindType =
  (typeof ListenersWsRequiredBindType)[keyof typeof ListenersWsRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWsRequiredBindType = {
  ws: 'ws',
} as const

export type ListenersWsRequiredBindMaxConnections = 'infinity' | number

export type ListenersWsRequiredBindEnableAuthn =
  (typeof ListenersWsRequiredBindEnableAuthn)[keyof typeof ListenersWsRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWsRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWsRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWsRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWsRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWsRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWsNotRequiredBindType =
  (typeof ListenersWsNotRequiredBindType)[keyof typeof ListenersWsNotRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWsNotRequiredBindType = {
  ws: 'ws',
} as const

export type ListenersWsNotRequiredBindMaxConnections = 'infinity' | number

export type ListenersWsNotRequiredBindEnableAuthn =
  (typeof ListenersWsNotRequiredBindEnableAuthn)[keyof typeof ListenersWsNotRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWsNotRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWsNotRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind?: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWsNotRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWsNotRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWsNotRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWithNameWssRequiredBindType =
  (typeof ListenersWithNameWssRequiredBindType)[keyof typeof ListenersWithNameWssRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameWssRequiredBindType = {
  wss: 'wss',
} as const

export type ListenersWithNameWssRequiredBindMaxConnections = 'infinity' | number

export type ListenersWithNameWssRequiredBindEnableAuthn =
  (typeof ListenersWithNameWssRequiredBindEnableAuthn)[keyof typeof ListenersWithNameWssRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameWssRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWithNameWssRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWithNameWssRequiredBindEnableAuthn
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWithNameWssRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  name: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerWssOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWithNameWssRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWithNameWsRequiredBindType =
  (typeof ListenersWithNameWsRequiredBindType)[keyof typeof ListenersWithNameWsRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameWsRequiredBindType = {
  ws: 'ws',
} as const

export type ListenersWithNameWsRequiredBindMaxConnections = 'infinity' | number

export type ListenersWithNameWsRequiredBindEnableAuthn =
  (typeof ListenersWithNameWsRequiredBindEnableAuthn)[keyof typeof ListenersWithNameWsRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameWsRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWithNameWsRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWithNameWsRequiredBindEnableAuthn
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWithNameWsRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  name: string
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tcp_options?: EmqxTcpOpts
  type: ListenersWithNameWsRequiredBindType
  websocket?: EmqxWsOpts
  zone?: string
}

export type ListenersWithNameTcpRequiredBindType =
  (typeof ListenersWithNameTcpRequiredBindType)[keyof typeof ListenersWithNameTcpRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameTcpRequiredBindType = {
  tcp: 'tcp',
} as const

export type ListenersWithNameTcpRequiredBindTcpBackend =
  (typeof ListenersWithNameTcpRequiredBindTcpBackend)[keyof typeof ListenersWithNameTcpRequiredBindTcpBackend]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameTcpRequiredBindTcpBackend = {
  gen_tcp: 'gen_tcp',
  socket: 'socket',
} as const

export type ListenersWithNameTcpRequiredBindParseUnit =
  (typeof ListenersWithNameTcpRequiredBindParseUnit)[keyof typeof ListenersWithNameTcpRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameTcpRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersWithNameTcpRequiredBindMaxConnections = 'infinity' | number

export type ListenersWithNameTcpRequiredBindEnableAuthn =
  (typeof ListenersWithNameTcpRequiredBindEnableAuthn)[keyof typeof ListenersWithNameTcpRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameTcpRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWithNameTcpRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWithNameTcpRequiredBindEnableAuthn
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWithNameTcpRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  name: string
  parse_unit?: ListenersWithNameTcpRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_backend?: ListenersWithNameTcpRequiredBindTcpBackend
  tcp_options?: EmqxTcpOpts
  type: ListenersWithNameTcpRequiredBindType
  zone?: string
}

export type ListenersWithNameSslRequiredBindType =
  (typeof ListenersWithNameSslRequiredBindType)[keyof typeof ListenersWithNameSslRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameSslRequiredBindType = {
  ssl: 'ssl',
} as const

export type ListenersWithNameSslRequiredBindParseUnit =
  (typeof ListenersWithNameSslRequiredBindParseUnit)[keyof typeof ListenersWithNameSslRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameSslRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersWithNameSslRequiredBindMaxConnections = 'infinity' | number

export type ListenersWithNameSslRequiredBindEnableAuthn =
  (typeof ListenersWithNameSslRequiredBindEnableAuthn)[keyof typeof ListenersWithNameSslRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameSslRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersWithNameSslRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWithNameSslRequiredBindEnableAuthn
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWithNameSslRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  name: string
  parse_unit?: ListenersWithNameSslRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_options?: EmqxTcpOpts
  type: ListenersWithNameSslRequiredBindType
  zone?: string
}

export type ListenersWithNameQuicRequiredBindType =
  (typeof ListenersWithNameQuicRequiredBindType)[keyof typeof ListenersWithNameQuicRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameQuicRequiredBindType = {
  quic: 'quic',
} as const

export type ListenersWithNameQuicRequiredBindMaxConnections = 'infinity' | number

export type ListenersWithNameQuicRequiredBindEnableAuthn =
  (typeof ListenersWithNameQuicRequiredBindEnableAuthn)[keyof typeof ListenersWithNameQuicRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersWithNameQuicRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export type ListenersTcpRequiredBindType =
  (typeof ListenersTcpRequiredBindType)[keyof typeof ListenersTcpRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpRequiredBindType = {
  tcp: 'tcp',
} as const

export type ListenersTcpRequiredBindTcpBackend =
  (typeof ListenersTcpRequiredBindTcpBackend)[keyof typeof ListenersTcpRequiredBindTcpBackend]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpRequiredBindTcpBackend = {
  gen_tcp: 'gen_tcp',
  socket: 'socket',
} as const

export type ListenersTcpRequiredBindParseUnit =
  (typeof ListenersTcpRequiredBindParseUnit)[keyof typeof ListenersTcpRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersTcpRequiredBindMaxConnections = 'infinity' | number

export type ListenersTcpRequiredBindEnableAuthn =
  (typeof ListenersTcpRequiredBindEnableAuthn)[keyof typeof ListenersTcpRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersTcpRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersTcpRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersTcpRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  parse_unit?: ListenersTcpRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_backend?: ListenersTcpRequiredBindTcpBackend
  tcp_options?: EmqxTcpOpts
  type: ListenersTcpRequiredBindType
  zone?: string
}

export type ListenersTcpNotRequiredBindType =
  (typeof ListenersTcpNotRequiredBindType)[keyof typeof ListenersTcpNotRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpNotRequiredBindType = {
  tcp: 'tcp',
} as const

export type ListenersTcpNotRequiredBindTcpBackend =
  (typeof ListenersTcpNotRequiredBindTcpBackend)[keyof typeof ListenersTcpNotRequiredBindTcpBackend]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpNotRequiredBindTcpBackend = {
  gen_tcp: 'gen_tcp',
  socket: 'socket',
} as const

export type ListenersTcpNotRequiredBindParseUnit =
  (typeof ListenersTcpNotRequiredBindParseUnit)[keyof typeof ListenersTcpNotRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpNotRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersTcpNotRequiredBindMaxConnections = 'infinity' | number

export type ListenersTcpNotRequiredBindEnableAuthn =
  (typeof ListenersTcpNotRequiredBindEnableAuthn)[keyof typeof ListenersTcpNotRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersTcpNotRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersTcpNotRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind?: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersTcpNotRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersTcpNotRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  parse_unit?: ListenersTcpNotRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_backend?: ListenersTcpNotRequiredBindTcpBackend
  tcp_options?: EmqxTcpOpts
  type: ListenersTcpNotRequiredBindType
  zone?: string
}

export type ListenersStatusRunning = 'inconsistent' | boolean

export type ListenersStatusMaxConnections = 'infinity' | number

export interface ListenersStatus {
  /** @minimum 0 */
  current_connections?: number
  max_connections?: ListenersStatusMaxConnections
  resolved_address?: string
  resolved_address_from?: string
  running: ListenersStatusRunning
}

export type ListenersSslRequiredBindType =
  (typeof ListenersSslRequiredBindType)[keyof typeof ListenersSslRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslRequiredBindType = {
  ssl: 'ssl',
} as const

export type ListenersSslRequiredBindParseUnit =
  (typeof ListenersSslRequiredBindParseUnit)[keyof typeof ListenersSslRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersSslRequiredBindMaxConnections = 'infinity' | number

export type ListenersSslRequiredBindEnableAuthn =
  (typeof ListenersSslRequiredBindEnableAuthn)[keyof typeof ListenersSslRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersSslRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersSslRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersSslRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  parse_unit?: ListenersSslRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_options?: EmqxTcpOpts
  type: ListenersSslRequiredBindType
  zone?: string
}

export type ListenersSslNotRequiredBindType =
  (typeof ListenersSslNotRequiredBindType)[keyof typeof ListenersSslNotRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslNotRequiredBindType = {
  ssl: 'ssl',
} as const

export type ListenersSslNotRequiredBindParseUnit =
  (typeof ListenersSslNotRequiredBindParseUnit)[keyof typeof ListenersSslNotRequiredBindParseUnit]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslNotRequiredBindParseUnit = {
  chunk: 'chunk',
  frame: 'frame',
} as const

export type ListenersSslNotRequiredBindMaxConnections = 'infinity' | number

export type ListenersSslNotRequiredBindEnableAuthn =
  (typeof ListenersSslNotRequiredBindEnableAuthn)[keyof typeof ListenersSslNotRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersSslNotRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersSslNotRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  access_rules?: string[]
  allow_log_packet_data_from?: string
  bind?: string
  bytes_burst?: string
  bytes_rate?: string
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersSslNotRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersSslNotRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  parse_unit?: ListenersSslNotRequiredBindParseUnit
  proxy_protocol?: boolean
  proxy_protocol_timeout?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  tarpit?: EmqxListenerTarpit
  tcp_options?: EmqxTcpOpts
  type: ListenersSslNotRequiredBindType
  zone?: string
}

export type ListenersQuicRequiredBindType =
  (typeof ListenersQuicRequiredBindType)[keyof typeof ListenersQuicRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersQuicRequiredBindType = {
  quic: 'quic',
} as const

export type ListenersQuicRequiredBindMaxConnections = 'infinity' | number

export type ListenersQuicRequiredBindEnableAuthn =
  (typeof ListenersQuicRequiredBindEnableAuthn)[keyof typeof ListenersQuicRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersQuicRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersQuicRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  ciphers?: string[]
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersQuicRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersQuicRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerQuicSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  type: ListenersQuicRequiredBindType
  zone?: string
}

export type ListenersQuicNotRequiredBindType =
  (typeof ListenersQuicNotRequiredBindType)[keyof typeof ListenersQuicNotRequiredBindType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersQuicNotRequiredBindType = {
  quic: 'quic',
} as const

export type ListenersQuicNotRequiredBindMaxConnections = 'infinity' | number

export type ListenersQuicNotRequiredBindEnableAuthn =
  (typeof ListenersQuicNotRequiredBindEnableAuthn)[keyof typeof ListenersQuicNotRequiredBindEnableAuthn]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersQuicNotRequiredBindEnableAuthn = {
  false: false,
  true: true,
  quick_deny_anonymous: 'quick_deny_anonymous',
} as const

export interface ListenersQuicNotRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  allow_log_packet_data_from?: string
  bind?: string
  bytes_burst?: string
  bytes_rate?: string
  ciphers?: string[]
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersQuicNotRequiredBindEnableAuthn
  id: string
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersQuicNotRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerQuicSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  type: ListenersQuicNotRequiredBindType
  zone?: string
}

export interface ListenersNodeStatus {
  node?: string
  status?: ListenersStatus
}

export type ListenersListenerTypeStatusType =
  (typeof ListenersListenerTypeStatusType)[keyof typeof ListenersListenerTypeStatusType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersListenerTypeStatusType = {
  quic: 'quic',
  ssl: 'ssl',
  tcp: 'tcp',
  ws: 'ws',
  wss: 'wss',
} as const

export interface ListenersListenerTypeStatus {
  enable: boolean
  ids: string[]
  node_status?: ListenersNodeStatus[]
  status?: ListenersStatus
  type: ListenersListenerTypeStatusType
}

export type ListenersListenerIdStatusType =
  (typeof ListenersListenerIdStatusType)[keyof typeof ListenersListenerIdStatusType]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const ListenersListenerIdStatusType = {
  quic: 'quic',
  ssl: 'ssl',
  tcp: 'tcp',
  ws: 'ws',
  wss: 'wss',
} as const

export interface ListenersListenerIdStatus {
  /** @minimum 1 */
  acceptors?: number
  bind: string
  enable: boolean
  id: string
  name: string
  node_status?: ListenersNodeStatus[]
  /** @minimum 1 */
  number?: number
  status?: ListenersStatus
  type: ListenersListenerIdStatusType
}

export type EmqxWsOptsMqttPiggyback =
  (typeof EmqxWsOptsMqttPiggyback)[keyof typeof EmqxWsOptsMqttPiggyback]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxWsOptsMqttPiggyback = {
  multiple: 'multiple',
  single: 'single',
} as const

export type EmqxWsOptsMaxFrameSize = 'infinity' | number

export interface EmqxWsOpts {
  allow_origin_absence?: boolean
  check_origin_enable?: boolean
  check_origins?: string
  compress?: boolean
  deflate_opts?: EmqxDeflateOpts
  fail_if_no_subprotocol?: boolean
  idle_timeout?: string
  max_frame_size?: EmqxWsOptsMaxFrameSize
  mqtt_path?: string
  mqtt_piggyback?: EmqxWsOptsMqttPiggyback
  proxy_address_allow?: string[]
  proxy_address_header?: string
  proxy_port_header?: string
  supported_subprotocols?: string
  validate_utf8?: boolean
}

export type EmqxTcpOptsBufferRetentionStrategy =
  (typeof EmqxTcpOptsBufferRetentionStrategy)[keyof typeof EmqxTcpOptsBufferRetentionStrategy]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxTcpOptsBufferRetentionStrategy = {
  always: 'always',
  packet: 'packet',
} as const

export interface EmqxTcpOpts {
  /** @minimum 0 */
  active_n?: number
  /** @minimum 1 */
  backlog?: number
  buffer?: string
  buffer_retention_strategy?: EmqxTcpOptsBufferRetentionStrategy
  high_watermark?: string
  keepalive?: string
  low_watermark?: string
  nodelay?: boolean
  nolinger?: boolean
  recbuf?: string
  reuseaddr?: boolean
  send_timeout?: string
  send_timeout_close?: boolean
  sndbuf?: string
}

export interface EmqxOcsp {
  enable_ocsp_stapling?: boolean
  issuer_pem?: string
  refresh_http_timeout?: string
  refresh_interval?: string
  responder_url?: string
}

export interface EmqxManagedCertsServer {
  bundle_name: string
  namespace?: string
  sni?: string
}

export type EmqxListenerWssOptsVerify =
  (typeof EmqxListenerWssOptsVerify)[keyof typeof EmqxListenerWssOptsVerify]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerWssOptsVerify = {
  verify_none: 'verify_none',
  verify_peer: 'verify_peer',
} as const

export type EmqxListenerWssOptsSessionTickets =
  (typeof EmqxListenerWssOptsSessionTickets)[keyof typeof EmqxListenerWssOptsSessionTickets]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerWssOptsSessionTickets = {
  disabled: 'disabled',
  stateless: 'stateless',
  stateless_with_cert: 'stateless_with_cert',
} as const

export type EmqxListenerWssOptsPartialChain =
  (typeof EmqxListenerWssOptsPartialChain)[keyof typeof EmqxListenerWssOptsPartialChain]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerWssOptsPartialChain = {
  false: false,
  true: true,
  cacert_from_cacertfile: 'cacert_from_cacertfile',
  two_cacerts_from_cacertfile: 'two_cacerts_from_cacertfile',
} as const

export type EmqxListenerWssOptsManagedCerts = EmqxManagedCertsServer | EmqxManagedCertsServer[]

export type EmqxListenerWssOptsLogLevel =
  (typeof EmqxListenerWssOptsLogLevel)[keyof typeof EmqxListenerWssOptsLogLevel]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerWssOptsLogLevel = {
  alert: 'alert',
  all: 'all',
  critical: 'critical',
  debug: 'debug',
  emergency: 'emergency',
  error: 'error',
  info: 'info',
  none: 'none',
  notice: 'notice',
  warning: 'warning',
} as const

export interface EmqxListenerWssOpts {
  cacertfile?: string
  /** @deprecated */
  cacerts?: boolean
  certfile?: string
  ciphers?: string[]
  client_renegotiation?: boolean
  /** @minimum 0 */
  depth?: number
  dhfile?: string
  fail_if_no_peer_cert?: boolean
  handshake_timeout?: string
  hibernate_after?: string
  honor_cipher_order?: boolean
  keyfile?: string
  log_level?: EmqxListenerWssOptsLogLevel
  managed_certs?: EmqxListenerWssOptsManagedCerts
  partial_chain?: EmqxListenerWssOptsPartialChain
  password?: string
  reuse_sessions?: boolean
  secure_renegotiate?: boolean
  session_tickets?: EmqxListenerWssOptsSessionTickets
  verify?: EmqxListenerWssOptsVerify
  verify_peer_ext_key_usage?: string
  versions?: string[]
}

export type EmqxListenerTarpitSize = 'auto' | number

export interface EmqxListenerTarpit {
  delay?: string
  size?: EmqxListenerTarpitSize
}

export type EmqxListenerSslOptsVerify =
  (typeof EmqxListenerSslOptsVerify)[keyof typeof EmqxListenerSslOptsVerify]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerSslOptsVerify = {
  verify_none: 'verify_none',
  verify_peer: 'verify_peer',
} as const

export type EmqxListenerSslOptsSessionTickets =
  (typeof EmqxListenerSslOptsSessionTickets)[keyof typeof EmqxListenerSslOptsSessionTickets]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerSslOptsSessionTickets = {
  disabled: 'disabled',
  stateless: 'stateless',
  stateless_with_cert: 'stateless_with_cert',
} as const

export type EmqxListenerSslOptsPartialChain =
  (typeof EmqxListenerSslOptsPartialChain)[keyof typeof EmqxListenerSslOptsPartialChain]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerSslOptsPartialChain = {
  false: false,
  true: true,
  cacert_from_cacertfile: 'cacert_from_cacertfile',
  two_cacerts_from_cacertfile: 'two_cacerts_from_cacertfile',
} as const

export type EmqxListenerSslOptsManagedCerts = EmqxManagedCertsServer | EmqxManagedCertsServer[]

export type EmqxListenerSslOptsLogLevel =
  (typeof EmqxListenerSslOptsLogLevel)[keyof typeof EmqxListenerSslOptsLogLevel]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerSslOptsLogLevel = {
  alert: 'alert',
  all: 'all',
  critical: 'critical',
  debug: 'debug',
  emergency: 'emergency',
  error: 'error',
  info: 'info',
  none: 'none',
  notice: 'notice',
  warning: 'warning',
} as const

export interface EmqxListenerSslOpts {
  cacertfile?: string
  /** @deprecated */
  cacerts?: boolean
  certfile?: string
  ciphers?: string[]
  client_renegotiation?: boolean
  /** @minimum 0 */
  depth?: number
  dhfile?: string
  enable_crl_check?: boolean
  fail_if_no_peer_cert?: boolean
  gc_after_handshake?: boolean
  handshake_timeout?: string
  hibernate_after?: string
  honor_cipher_order?: boolean
  keyfile?: string
  log_level?: EmqxListenerSslOptsLogLevel
  managed_certs?: EmqxListenerSslOptsManagedCerts
  ocsp?: EmqxOcsp
  partial_chain?: EmqxListenerSslOptsPartialChain
  password?: string
  reuse_sessions?: boolean
  secure_renegotiate?: boolean
  session_tickets?: EmqxListenerSslOptsSessionTickets
  verify?: EmqxListenerSslOptsVerify
  verify_peer_ext_key_usage?: string
  versions?: string[]
}

export type EmqxListenerQuicSslOptsVerify =
  (typeof EmqxListenerQuicSslOptsVerify)[keyof typeof EmqxListenerQuicSslOptsVerify]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxListenerQuicSslOptsVerify = {
  verify_none: 'verify_none',
  verify_peer: 'verify_peer',
} as const

export type EmqxListenerQuicSslOptsManagedCerts = EmqxManagedCertsServer | EmqxManagedCertsServer[]

export interface EmqxListenerQuicSslOpts {
  cacertfile?: string
  certfile?: string
  keyfile?: string
  managed_certs?: EmqxListenerQuicSslOptsManagedCerts
  password?: string
  verify?: EmqxListenerQuicSslOptsVerify
}

export interface ListenersWithNameQuicRequiredBind {
  /** @minimum 1 */
  acceptors?: number
  allow_log_packet_data_from?: string
  bind: string
  bytes_burst?: string
  bytes_rate?: string
  ciphers?: string[]
  /** @minimum 0 */
  current_connections?: number
  delivery_bytes_burst?: string
  delivery_bytes_rate?: string
  delivery_messages_burst?: string
  delivery_messages_rate?: string
  enable?: boolean
  enable_authn?: ListenersWithNameQuicRequiredBindEnableAuthn
  max_conn_burst?: string
  max_conn_rate?: string
  max_connections?: ListenersWithNameQuicRequiredBindMaxConnections
  messages_burst?: string
  messages_rate?: string
  mountpoint?: string
  name: string
  resolved_address?: string
  resolved_address_from?: string
  running?: boolean
  ssl_options?: EmqxListenerQuicSslOpts
  subscribes_burst?: string
  subscribes_rate?: string
  type: ListenersWithNameQuicRequiredBindType
  zone?: string
}

export type EmqxDeflateOptsStrategy =
  (typeof EmqxDeflateOptsStrategy)[keyof typeof EmqxDeflateOptsStrategy]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxDeflateOptsStrategy = {
  default: 'default',
  filtered: 'filtered',
  huffman_only: 'huffman_only',
  rle: 'rle',
} as const

export type EmqxDeflateOptsServerContextTakeover =
  (typeof EmqxDeflateOptsServerContextTakeover)[keyof typeof EmqxDeflateOptsServerContextTakeover]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxDeflateOptsServerContextTakeover = {
  no_takeover: 'no_takeover',
  takeover: 'takeover',
} as const

export type EmqxDeflateOptsLevel = (typeof EmqxDeflateOptsLevel)[keyof typeof EmqxDeflateOptsLevel]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxDeflateOptsLevel = {
  best_compression: 'best_compression',
  best_speed: 'best_speed',
  default: 'default',
  none: 'none',
} as const

export type EmqxDeflateOptsClientContextTakeover =
  (typeof EmqxDeflateOptsClientContextTakeover)[keyof typeof EmqxDeflateOptsClientContextTakeover]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const EmqxDeflateOptsClientContextTakeover = {
  no_takeover: 'no_takeover',
  takeover: 'takeover',
} as const

export interface EmqxDeflateOpts {
  client_context_takeover?: EmqxDeflateOptsClientContextTakeover
  /**
   * @minimum 8
   * @maximum 15
   */
  client_max_window_bits?: number
  level?: EmqxDeflateOptsLevel
  /**
   * @minimum 1
   * @maximum 9
   */
  mem_level?: number
  server_context_takeover?: EmqxDeflateOptsServerContextTakeover
  /**
   * @minimum 8
   * @maximum 15
   */
  server_max_window_bits?: number
  strategy?: EmqxDeflateOptsStrategy
}
