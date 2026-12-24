export type GetTopicsTopic404Code =
  (typeof GetTopicsTopic404Code)[keyof typeof GetTopicsTopic404Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetTopicsTopic404Code = {
  TOPIC_NOT_FOUND: 'TOPIC_NOT_FOUND',
} as const

export type GetTopicsTopic404 = {
  code?: GetTopicsTopic404Code
  message?: string
}

export type GetTopics400Code = (typeof GetTopics400Code)[keyof typeof GetTopics400Code]

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GetTopics400Code = {
  INVALID_PARAMETER: 'INVALID_PARAMETER',
} as const

export type GetTopics400 = {
  code?: GetTopics400Code
  message?: string
}

export type GetTopics200 = {
  data?: EmqxMgmtApiTopicsTopic[]
  meta?: PublicMeta
}

export type PublicPageParameter = number

export type PublicLimitParameter = number

export type GetTopicsParams = {
  limit?: PublicLimitParameter
  page?: PublicPageParameter
  topic?: string
  node?: string
}

export interface PublicMeta {
  /** @minimum 0 */
  count?: number
  hasnext: boolean
  /**
   * @minimum 1
   * @maximum 10000
   */
  limit?: number
  /** @minimum 1 */
  page?: number
}

export interface EmqxMgmtApiTopicsTopic {
  node: string
  session?: string
  topic: string
}
