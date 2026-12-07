import { BasicRule, RuleItem } from '@/types/rule'

export default (): {
  createRawRuleForm: (from?: string) => BasicRule
  getRuleDataForUpdate: (rule: RuleItem) => Partial<RuleItem>
} => {
  const createRuleID = () => `rule_${createRandomString(4)}`

  const { transSQLFormDataToSQL } = useRuleUtils()

  const createRawRuleForm = (from = DEFAULT_FROM): BasicRule => ({
    id: createRuleID(),
    sql: transSQLFormDataToSQL(DEFAULT_SELECT, [from]),
    actions: [],
    description: '',
    enable: true,
  })

  const getRuleDataForUpdate = ({
    id,
    sql,
    enable,
    consume_message,
    description,
    actions,
    namespace,
  }: RuleItem): Partial<RuleItem> => ({
    id,
    sql,
    enable,
    consume_message,
    description,
    actions,
    namespace,
  })

  return {
    createRawRuleForm,
    getRuleDataForUpdate,
  }
}
