import {
  deleteGlobalCertBundle,
  deleteNamespaceCertBundle,
  getGlobalCertBundleInfo,
  getGlobalCertBundleList,
  getNamespaceCertBundleInfo,
  getNamespaceCertBundleList,
  postGlobalCertBundle,
  postNamespaceCertBundle,
} from '@/api/tlsManagement'
import { CertKind } from '@/types/enum'
import { CertBundleIn, ManagedCerts, ManagedCertsServer } from '@/types/typeAlias'

export interface CertBundleForm extends CertBundleIn {
  name: string
  namespace?: string
}

type ReferencingConfigPath = Array<string | number>
export type ReferencingConfigs = Record<string, ReferencingConfigPath[] | undefined>

export interface CertInUseError {
  referencingConfigs: ReferencingConfigs
}

export enum CertBundleType {
  /**
   * cert + key + [key_password]
   */
  Regular = 'regular',
  /**
   * acc_key
   */
  ACME = 'acme',
}

const useCertBundle = () => {
  const createEmptyCertBundle = (): CertBundleIn => {
    return {
      acc_key: '',
      ca: '',
      chain: '',
      key: '',
      key_password: '',
    }
  }

  const createEmptyCertBundleForm = (): CertBundleForm => {
    return {
      name: '',
      namespace: undefined,
      ...createEmptyCertBundle(),
    }
  }

  const submitCertBundle = async (form: CertBundleForm, initialForm?: CertBundleForm) => {
    const { name, namespace, ...files } = form
    const data: CertBundleIn = {}
    // Existing values are server paths. Upload only file contents supplied in this edit.
    for (const kind of Object.keys(files) as (keyof CertBundleIn)[]) {
      const value = files[kind]
      if (value && value !== initialForm?.[kind]) {
        data[kind] = value
      }
    }
    if (initialForm && Object.keys(data).length === 0) {
      return
    }
    return namespace
      ? postNamespaceCertBundle(namespace, name, data)
      : postGlobalCertBundle(name, data)
  }

  const deleteCertFile = (formData: CertBundleForm, kind: CertKind) => {
    const { name, namespace } = formData
    if (namespace) {
      return deleteNamespaceCertBundle(namespace, name, { kind })
    }
    return deleteGlobalCertBundle(name, { kind })
  }

  const removeUselessCerts = async (currentForm: CertBundleForm, initialForm: CertBundleForm) => {
    const keysNeedRemove: Array<CertKind> = []
    ;[CertKind.AccKey, CertKind.CA, CertKind.Chain, CertKind.Key, CertKind.KeyPassword].forEach(
      (kind) => {
        if (initialForm[kind] && !currentForm[kind]) {
          keysNeedRemove.push(kind)
        }
      },
    )
    const results = await Promise.allSettled(
      keysNeedRemove.map((kind: CertKind) => deleteCertFile(currentForm, kind)),
    )
    let hasReferenceError = false
    const allReferencingConfigs: ReferencingConfigs = {}
    let firstUnhandledError: unknown
    results.forEach((result) => {
      if (result.status === 'rejected') {
        const referencingConfigs = (result.reason as any)?.response?.data?.referencing_configs
        if (referencingConfigs && typeof referencingConfigs === 'object') {
          hasReferenceError = true
          Object.entries(referencingConfigs as ReferencingConfigs).forEach(
            ([namespace, entries]) => {
              if (!Array.isArray(entries)) {
                return
              }
              const currentEntries = allReferencingConfigs[namespace] ?? []
              const entryKeys = new Set(currentEntries.map((entry) => JSON.stringify(entry)))
              entries.forEach((entry) => {
                const entryKey = JSON.stringify(entry)
                if (!entryKeys.has(entryKey)) {
                  currentEntries.push(entry)
                  entryKeys.add(entryKey)
                }
              })
              allReferencingConfigs[namespace] = currentEntries
            },
          )
        } else if (!firstUnhandledError) {
          firstUnhandledError = result.reason
        }
      }
    })
    if (firstUnhandledError) {
      return Promise.reject(firstUnhandledError)
    }
    if (hasReferenceError) {
      const error: CertInUseError = {
        referencingConfigs: allReferencingConfigs,
      }
      return Promise.reject(error)
    }
  }

  const getCertBundleList = async (namespace?: string) => {
    if (namespace) {
      return getNamespaceCertBundleList(namespace)
    }
    return await getGlobalCertBundleList()
  }

  const deleteCertBundle = async (name: string, namespace?: string) => {
    if (namespace) {
      return deleteNamespaceCertBundle(namespace, name)
    }
    return deleteGlobalCertBundle(name)
  }

  const getCertBundleInfo = async (name: string, namespace?: string) => {
    if (namespace) {
      return getNamespaceCertBundleInfo(namespace, name)
    }
    return getGlobalCertBundleInfo(name)
  }

  const { t } = useI18n()
  const isBundleNameDuplicated = async (name: string, namespace?: string): Promise<boolean> => {
    try {
      const list = await getCertBundleList(namespace)
      const isDuplicated = list.some((bundle) => bundle.name === name)
      if (isDuplicated) {
        ElMessage.error(t('Base.isDuplicated'))
        return Promise.reject(new Error(t('Base.isDuplicated')))
      }
      return Promise.resolve(true)
    } catch (error) {
      ElMessage.error(t('Base.duplicatedCheckFailed'))
      return Promise.reject(error)
    }
  }

  return {
    createEmptyCertBundle,
    createEmptyCertBundleForm,
    removeUselessCerts,
    submitCertBundle,
    getCertBundleList,
    deleteCertBundle,
    getCertBundleInfo,
    isBundleNameDuplicated,
  }
}

export const useManagedCertConf = () => {
  const createEmptyManagedCertConf = (): ManagedCerts | ManagedCertsServer => {
    return { bundle_name: '', namespace: undefined }
  }
  return {
    createEmptyManagedCertConf,
  }
}

export default useCertBundle
