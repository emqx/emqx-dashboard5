// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import avroJson from 'json-to-avro'
import avro from 'avsc'

function applyAvroDefaults(type: avro.Type, data: unknown): unknown {
  if (
    !(type instanceof avro.types.RecordType) ||
    typeof data !== 'object' ||
    data === null ||
    Array.isArray(data)
  ) {
    return data
  }

  const config: Record<string, unknown> = { ...data }
  for (const field of type.fields) {
    const value = config[field.name]
    if (value !== undefined) {
      config[field.name] = applyAvroDefaults(field.type, value)
      continue
    }

    const defaultValue: unknown = field.defaultValue()
    if (defaultValue !== undefined) {
      // Encode defaults in Avro JSON so union values have their type tag.
      config[field.name] = JSON.parse(field.type.toString(defaultValue))
    }
  }
  return config
}

/**
 * Converts an object to Avro JSON format.
 * Special handling for union types. Converts a value like { value: 'test' } to { value: { string: 'test' } } for a schema ["null", "string"]
 * @param schema - The Avro schema.
 * @param data - The object to be converted.
 * @returns The converted object in Avro JSON format.
 */
export function objectToAvroJson(
  schema: avro.Schema,
  data: Record<string, any>,
): Promise<Record<string, any>> {
  return new Promise((resolve, reject) => {
    try {
      const result = avroJson.jsonToAvro(schema, data)
      resolve(result)
    } catch (error) {
      const err = error as unknown as Error
      ElMessage.error(`Error validating Avro data: ${err.message}`)
      reject(error)
    }
  })
}

/**
 * Converts Avro JSON data to a JavaScript object based on the provided Avro schema.
 * Special handling for union types. Converts a value like { value: 'test' } to { value: { string: 'test' } } for a schema ["null", "string"]
 * @param schema - The Avro schema used for conversion.
 * @param data - The Avro JSON data to be converted.
 * @returns The converted JavaScript object.
 */
export function AvroJsonToObject(
  schema: avro.Schema,
  data: Record<string, any>,
): Promise<Record<string, any>> {
  return new Promise((resolve, reject) => {
    try {
      const type = avro.Type.forSchema(schema, { wrapUnions: true })
      const result = avroJson.avroToJson(schema, applyAvroDefaults(type, data))
      resolve(result)
    } catch (error) {
      const err = error as unknown as Error
      ElMessage.error(`Error converting Avro JSON to object: ${err}`)
      reject(error)
    }
  })
}

export default {}
