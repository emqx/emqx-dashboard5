import lodash from 'lodash'

const { isObject, get, set, isArray, isPlainObject } = lodash

const paramRefReg = /^#\/components\/parameters\//
const schemaRefReg = /^#\/components\/schemas\//

const compareStrings = (a, b) => {
  if (a === b) {
    return 0
  }
  return a < b ? -1 : 1
}

const getSortKey = (value) => {
  if (isPlainObject(value)) {
    return `2:object:${JSON.stringify(value)}`
  }
  if (isArray(value)) {
    return `1:array:${JSON.stringify(value)}`
  }
  return `0:${typeof value}:${String(value)}`
}

const removeAllDesc = (swaggerJSON) => {
  const walk = (target) => {
    if (!isObject(target)) return
    Object.entries(target).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => walk(item))
      } else if (isObject(value)) {
        walk(value)
      } else if (typeof value === 'string' && key === 'description') {
        Reflect.deleteProperty(target, key)
      }
    })
  }
  walk(swaggerJSON)
  return swaggerJSON
}

const filterUselessRequest = (swaggerJSON, tag) => {
  const ret = swaggerJSON
  const { paths } = swaggerJSON
  Object.entries(paths).forEach(([path, methodRequestMap]) => {
    Object.entries(methodRequestMap).forEach(([method, request]) => {
      if (!request.tags.includes(tag)) {
        Reflect.deleteProperty(methodRequestMap, method)
      }
    })
    if (Object.keys(methodRequestMap).length === 0) {
      Reflect.deleteProperty(paths, path)
    }
  })
  return ret
}

const getTargetRequestArr = (swaggerJSON) => {
  const { paths } = swaggerJSON
  const targetRequestArr = []
  Object.entries(paths).forEach(([, methods]) => {
    Object.entries(methods).forEach(([, request]) => {
      targetRequestArr.push(request)
    })
  })
  return targetRequestArr
}

const removeRefRoot = (ref) => ref.replace(/^#\//, '')

const getParamRefsInRequestArr = (requestArr) => {
  return [
    ...requestArr.reduce((set, request) => {
      const { parameters } = request
      if (!parameters) return set
      const refs = parameters.reduce((arr, { $ref }) => {
        if ($ref && typeof $ref === 'string' && paramRefReg.test($ref)) {
          arr.push($ref)
        }
        return arr
      }, [])
      refs.forEach((ref) => set.add(ref))
      return set
    }, new Set()),
  ]
}

const getSchemaRefsInRequest = (requestItem) => {
  const refArr = []
  const walk = (target) => {
    Object.entries(target).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => walk(item))
      } else if (isObject(value)) {
        walk(value)
      } else if (typeof value === 'string' && key === '$ref' && schemaRefReg.test(value)) {
        refArr.push(value)
      }
    })
  }
  walk(requestItem)
  return refArr
}

const getSchemaRefsInRequestArr = (requestArr) => {
  const refsArr = requestArr.reduce((set, item) => {
    const refs = getSchemaRefsInRequest(item)
    refs.forEach((ref) => set.add(ref))
    return set
  }, new Set())
  return Array.from(refsArr)
}

const getPathByRef = (ref) => removeRefRoot(ref).split('/')

const deepTraversalRefToGetAllRefs = (swaggerJSON, ref) => {
  const allRefs = []
  const walk = (target) => {
    if (!isObject(target)) return
    Object.entries(target).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => walk(item))
      } else if (isObject(value)) {
        walk(value)
      } else if (typeof value === 'string' && key === '$ref') {
        allRefs.push(value)
        const refObj = get(swaggerJSON, getPathByRef(value))
        walk(refObj)
      }
    })
  }
  const refObj = get(swaggerJSON, getPathByRef(ref))
  walk(refObj)
  return allRefs
}

const getAllRefsByRefArr = (swaggerJSON, refArr) => {
  const allRefs = refArr.reduce((set, ref) => {
    const refs = deepTraversalRefToGetAllRefs(swaggerJSON, ref)
    refs.forEach((ref) => set.add(ref))
    set.add(ref)
    return set
  }, new Set())
  return Array.from(allRefs)
}

const keepTargetParam = (swaggerJSON, refs) => {
  const sortedRefs = refs.sort(compareStrings)
  const params = sortedRefs.reduce((obj, ref) => {
    const path = getPathByRef(ref)
    const key = path[path.length - 1]
    obj[key] = get(swaggerJSON, path)
    return obj
  }, {})
  swaggerJSON.components.parameters = params
  return swaggerJSON
}

const keepTargetSchema = (swaggerJSON, refs) => {
  const sortedRefs = refs.sort(compareStrings)
  const schemas = sortedRefs.reduce((obj, ref) => {
    const path = getPathByRef(ref)
    const key = path[path.length - 1]
    obj[key] = get(swaggerJSON, path)
    return obj
  }, {})
  swaggerJSON.components.schemas = schemas
  return swaggerJSON
}

const handleActionJSON = (swaggerJSON) => {
  const path = [
    'paths',
    '/action_types',
    'get',
    'responses',
    '200',
    'content',
    'application/json',
    'schema',
    'items',
    'enum',
  ]
  const enums = get(swaggerJSON, path)
  if (enums) {
    set(swaggerJSON, path, enums.sort(compareStrings))
  }
  return swaggerJSON
}

const handleSourceJSON = (swaggerJSON) => {
  const path = [
    'paths',
    '/source_types',
    'get',
    'responses',
    '200',
    'content',
    'application/json',
    'schema',
    'items',
    'enum',
  ]
  const enums = get(swaggerJSON, path)
  if (enums) {
    set(swaggerJSON, path, enums.sort(compareStrings))
  }
  return swaggerJSON
}

const sortMetricsKey = (metrics) => {
  const sortedMetrics = Object.keys(metrics).sort(compareStrings)
  const sortedMetricsObj = sortedMetrics.reduce((obj, key) => {
    obj[key] = metrics[key]
    return obj
  }, {})
  return sortedMetricsObj
}
const handleMetricsJSON = (swaggerJSON) => {
  const handleTarget = (key) => {
    const targetObj = swaggerJSON.components.schemas[key].properties
    swaggerJSON.components.schemas[key].properties = sortMetricsKey(targetObj)
  }
  handleTarget('emqx_dashboard_monitor_api.sampler_current')
  handleTarget('emqx_dashboard_monitor_api.sampler_current_node')
  return swaggerJSON
}

const handleMqttJSON = (swaggerJSON) => {
  const namespace =
    swaggerJSON.components.schemas['topic_metrics2.collection_view']?.properties.namespace
  // Orval drops null from enums, but global collections have a null namespace.
  if (namespace?.oneOf?.some((item) => item.enum?.includes(null))) {
    namespace.nullable = true
  }
  return swaggerJSON
}

const specialHandlers = new Map([
  ['Actions', handleActionJSON],
  ['Sources', handleSourceJSON],
  ['Metrics', handleMetricsJSON],
  ['MQTT', handleMqttJSON],
])

const sortObj = (rawObj) => {
  if (Array.isArray(rawObj)) {
    rawObj.forEach((item, index) => {
      if (isPlainObject(item) || isArray(item)) {
        rawObj[index] = sortObj(item)
      } else {
        rawObj[index] = item
      }
    })
    return rawObj.sort((a, b) => compareStrings(getSortKey(a), getSortKey(b)))
  }
  Object.entries(rawObj).forEach(([key, value]) => {
    if (isPlainObject(value) || isArray(value)) {
      rawObj[key] = sortObj(value)
    } else {
      rawObj[key] = value
    }
  })
  const sortedKeys = Object.keys(rawObj).sort(compareStrings)
  const sortedObj = sortedKeys.reduce((obj, key) => {
    obj[key] = rawObj[key]
    return obj
  }, {})
  return sortedObj
}

const sortOneofRefs = (oneofRefs) => {
  const sortedRefs = oneofRefs.sort((a, b) => {
    const aValue = a.$ref || (a.enum && a.enum[0])
    const bValue = b.$ref || (b.enum && b.enum[0])
    if (aValue && bValue) {
      return compareStrings(String(aValue), String(bValue))
    }
    return compareStrings(getSortKey(a), getSortKey(b))
  })
  return sortedRefs
}

const sortDataContent = (data) => {
  if (data.content) {
    Object.values(data.content).forEach((content) => {
      if (content.schema && content.schema.oneOf) {
        content.schema.oneOf = sortOneofRefs(content.schema.oneOf)
      }
    })
  }
}

const sortResult = (swaggerJSON) => {
  const ret = sortObj(swaggerJSON)
  const { paths, components } = ret
  Object.values(paths).forEach((path) => {
    Object.values(path).forEach((method) => {
      if (method.responses) {
        Object.values(method.responses).forEach((response) => {
          sortDataContent(response)
        })
      }
      if (method.requestBody) {
        sortDataContent(method.requestBody)
      }
    })
  })
  return ret
}

const filterTargetSchema = (swaggerJSON, tag) => {
  const filteredUselessPathsJSON = filterUselessRequest(swaggerJSON, tag)
  const targetRequestArr = getTargetRequestArr(filteredUselessPathsJSON, tag)
  const paramRefs = getParamRefsInRequestArr(targetRequestArr)

  const firstLevelRefs = getSchemaRefsInRequestArr(targetRequestArr)
  const schemaRefs = getAllRefsByRefArr(filteredUselessPathsJSON, firstLevelRefs)

  let ret = keepTargetParam(keepTargetSchema(filteredUselessPathsJSON, schemaRefs), paramRefs)
  const specialHandler = specialHandlers.get(tag)
  if (specialHandler) {
    ret = specialHandler(ret)
  }
  const returnData = sortResult(removeAllDesc(ret))
  console.log(JSON.stringify(returnData))
  return returnData
}

export default filterTargetSchema
