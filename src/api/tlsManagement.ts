import http from '@/common/http'
import { CertKind } from '@/types/enum'
import type {
  CertBundleIn,
  CertBundleInfo,
  CertBundleOut,
  NamespaceCertBundleInfo,
  TrustedCaAppendIn,
  TrustedCaAppendOut,
  TrustedCaCertificate,
  TrustedCaDeleteOut,
} from '@/types/typeAlias'

const CERT_CUSTOM_ERRORS = [400]

const globalTrustsPath = (name: string) => `/certs/global/name/${encodeURIComponent(name)}/trusts`

export const getGlobalTrustedCaCertificates = (name: string): Promise<TrustedCaCertificate[]> =>
  http.get(globalTrustsPath(name), { errorsHandleCustom: [400, 403, 404, 405, 500] })

export const appendGlobalTrustedCaCertificates = (
  name: string,
  data: TrustedCaAppendIn,
): Promise<Required<TrustedCaAppendOut>> =>
  http.post(globalTrustsPath(name), data, { keepSpaces: true })

export const deleteGlobalTrustedCaCertificate = (
  name: string,
  fingerprint: string,
): Promise<Required<TrustedCaDeleteOut>> =>
  http.delete(`${globalTrustsPath(name)}/${encodeURIComponent(fingerprint)}`, {
    errorsHandleCustom: CERT_CUSTOM_ERRORS,
  })

export const cleanPemCache = (): Promise<void> => {
  return http.post('/certs/pem_cache_clean')
}

export const postGlobalCertBundle = (name: string, data: CertBundleIn): Promise<void> => {
  return http.post(`/certs/global/name/${encodeURIComponent(name)}`, data)
}

export const getGlobalCertBundleList = (): Promise<CertBundleOut[]> => {
  return http.get(`/certs/global/list`)
}

export const getGlobalCertBundleInfo = (name: string): Promise<CertBundleInfo> => {
  return http.get(`/certs/global/name/${encodeURIComponent(name)}`)
}

export const deleteGlobalCertBundle = (
  name: string,
  options?: { kind?: CertKind },
): Promise<void> => {
  const { kind } = options ?? {}
  return http.delete(`/certs/global/name/${encodeURIComponent(name)}`, {
    params: { kind },
    errorsHandleCustom: CERT_CUSTOM_ERRORS,
  })
}

export const postNamespaceCertBundle = (
  namespace: string,
  name: string,
  data: CertBundleIn,
): Promise<void> => {
  return http.post(
    `/certs/ns/${encodeURIComponent(namespace)}/name/${encodeURIComponent(name)}`,
    data,
  )
}

export const getNamespaceCertBundleList = (namespace: string): Promise<CertBundleOut[]> => {
  return http.get(`/certs/ns/${encodeURIComponent(namespace)}/list`)
}

export const getNamespaceCertBundleInfo = (
  namespace: string,
  name: string,
): Promise<NamespaceCertBundleInfo> => {
  return http.get(`/certs/ns/${encodeURIComponent(namespace)}/name/${encodeURIComponent(name)}`)
}

export const deleteNamespaceCertBundle = (
  namespace: string,
  name: string,
  options?: { kind?: CertKind },
): Promise<void> => {
  const { kind } = options ?? {}
  return http.delete(
    `/certs/ns/${encodeURIComponent(namespace)}/name/${encodeURIComponent(name)}`,
    {
      params: { kind },
      errorsHandleCustom: CERT_CUSTOM_ERRORS,
    },
  )
}
