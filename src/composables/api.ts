import { useLocalStorage } from '@vueuse/core'
import { useAxios, type UseAxiosOptions } from '@vueuse/integrations/useAxios'
import type { AxiosProgressEvent } from 'axios'

const host = import.meta.env.VITE_BACKEND_URL || 'http://172.17.17.109/mediabe'
const loginUrl = '/api/v1/auth/login'

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
export type ApiOptions = UseAxiosOptions
export function useApi<T>(url: string, method: ApiMethod, options?: ApiOptions, onUploadProgress?: (event: AxiosProgressEvent)=> void) {
  const token = useLocalStorage('token', '')

  return useAxios<T>(
    url,
    {
      method,
      baseURL: host,
      headers: {
        ...(token.value && url !== loginUrl ? { Authorization: `Bearer ${token.value}` } : {})
      },
      onUploadProgress,
    },
    { immediate: false, ...options }
  )
}
