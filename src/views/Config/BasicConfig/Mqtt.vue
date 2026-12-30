<template>
  <div class="mqtt app-wrapper">
    <el-card class="app-card allow-overflow">
      <schema-form
        ref="SchemaFormCom"
        type="mqtt"
        need-rules
        :according-to="{ ref: ['paths', '/configs/global_zone', 'get'] }"
        :form="configs"
        :form-props="{ labelWidth: isZhLang(state.lang) ? 254 : 312 }"
        :btn-loading="saveLoading"
        :record-loading="configLoading"
        :props-order-map="propsOrderMap"
        :data-handler="handleSchema"
        @save="handleSave"
      >
      </schema-form>
    </el-card>
  </div>
</template>

<script lang="ts">
import { getDefaultZoneConfigs, updateDefaultZoneConfigs } from '@/api/config'
import { Zone } from '@/types/config'
import { Properties } from '@/types/schemaForm'

export default defineComponent({
  name: 'Mqtt',
  setup() {
    const configs = ref({})
    const saveLoading = ref(false)
    const { t } = useI18n()
    const { state } = useStore()

    let rawData: any = undefined
    const SchemaFormCom = ref()
    const configLoading = ref(false)
    const checkDataIsChanged = () => rawData && !isEqual(SchemaFormCom.value?.configForm, rawData)
    useDataNotSaveConfirm(checkDataIsChanged)

    const propsOrderMap = createOrderObj(
      [
        'max_packet_size',
        'max_connect_packet_size',
        'max_connect_user_properties',
        'max_qos_allowed',
        'max_clientid_len',
        'max_topic_levels',
        'max_topic_alias',
        'wildcard_subscription',
        'shared_subscription',
        'shared_subscription_strategy',
        'shared_subscription_initial_sticky_pick',
        'exclusive_subscription',
        'retain_available',
        'ignore_loop_deliver',
        'subscription_message_filter',
        'strict_mode',
        'response_information',
        'keepalive_multiplier',
        'server_keepalive',
        'use_username_as_clientid',
        'peer_cert_as_username',
        'peer_cert_as_clientid',
        'idle_timeout',
        'stats_emit_interval',
        'hibernate_after',
        'min_heap_size',
        'minor_gc_every',
        'minor_gc_after',
      ],
      0,
    )

    const { createRequiredRule } = useFormRules()
    const getSchemaText = (key: string) => t(`ConfigSchema.${key}`)
    const handleSchema = (data: { components: Properties; rules: SchemaRules }) => {
      const { client_attrs_init } = data?.components?.mqtt?.properties || {}
      const { max_packet_size, max_connect_packet_size } = data?.components?.mqtt?.properties || {}
      if (client_attrs_init) {
        if (!client_attrs_init.componentProps) {
          client_attrs_init.componentProps = {}
        }
        client_attrs_init.componentProps.columnsProps = {
          set_as_attr: { minWidth: 140 },
          expression: { minWidth: 200 },
        }
        if (client_attrs_init.path) {
          if (!data.rules[client_attrs_init.path]) {
            data.rules[client_attrs_init.path] = []
          }
          data.rules[client_attrs_init.path].push({
            validator(rules: any, value: any, cb: (errors?: Error) => void) {
              const setAsAttrArr = value?.map?.((item: any) => item.set_as_attr)
              const uniqueSetAsAttrArr = [...new Set(setAsAttrArr)]
              if (
                value?.every(({ set_as_attr }: any) => !!set_as_attr) &&
                setAsAttrArr.length !== uniqueSetAsAttrArr.length
              ) {
                cb(new Error(t('BasicConfig.duplicatedAttrError')))
              }
              cb()
            },
          })

          if (client_attrs_init?.items?.properties) {
            Object.entries(client_attrs_init.items.properties).forEach(([key, item]: any) => {
              if (!data.rules[item.path]) {
                data.rules[item.path] = []
              }
              data.rules[item.path].push(...createRequiredRule(''))
              if (key === 'set_as_attr') {
                data.rules[item.path].push({
                  validator(rules: any, value: any, cb: (errors?: Error) => void) {
                    // just validate the set_as_attr..
                    SchemaFormCom.value?.validateField?.([client_attrs_init.path])
                    cb()
                  },
                })
              }
            })
          }
        }
      }
      for (const property of [max_packet_size, max_connect_packet_size]) {
        if (property) {
          property.componentProps = property.componentProps || {}
          property.componentProps.units = ['MB', 'KB', 'B']
        }
      }

      const { items } = client_attrs_init || {}
      if (items) {
        const { expression, set_as_attr } = items?.properties || {}
        if (expression) {
          expression.label = getSchemaText('client_attrs_init_expression.label')
          expression.description = getSchemaText('client_attrs_init_expression.desc')
        }
        if (set_as_attr) {
          set_as_attr.label = getSchemaText('client_attrs_init_set_as_attr.label')
        }
        items.properties = { set_as_attr, expression }
      }
      return data
    }

    const loadData = async () => {
      try {
        configLoading.value = true
        configs.value = await getDefaultZoneConfigs()
        rawData = cloneDeep(configs.value)
      } catch (error) {
        //
      } finally {
        configLoading.value = false
      }
    }
    const reloading = () => {
      loadData()
    }
    const handleSave = async (val: Zone) => {
      try {
        await customValidate(SchemaFormCom.value)
        saveLoading.value = true
        const data = { ...val }
        await updateDefaultZoneConfigs(checkNSetToNullFromObj(data) as Zone)
        ElMessage.success(t('Base.updateSuccess'))
        reloading()
      } catch (error) {
        // ignore error
      } finally {
        saveLoading.value = false
      }
    }
    loadData()
    return {
      state,
      SchemaFormCom,
      configs,
      handleSchema,
      saveLoading,
      configLoading,
      propsOrderMap,
      handleSave,
    }
  },
})
</script>

<style lang="scss"></style>
