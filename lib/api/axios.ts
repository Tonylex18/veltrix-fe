import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

import type { ApiError } from './types'

const TOKEN_STORAGE_KEY = 'veltrix_token'
const EMAIL_VERIFIED_KEY = 'veltrix_email_verified'

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`))
  return match ? decodeURIComponent(match[2]) : null
}

export const getAuthToken = () => {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_STORAGE_KEY) ?? getCookie(TOKEN_STORAGE_KEY)
}

export const setAuthToken = (token: string) => {
  if (typeof window === 'undefined') return

  localStorage.setItem(TOKEN_STORAGE_KEY, token)
  const secure = window.location.protocol === 'https:' ? '; secure' : ''
  const maxAge = 60 * 60 * 24 * 7
  document.cookie = `${TOKEN_STORAGE_KEY}=${encodeURIComponent(
    token,
  )}; path=/; max-age=${maxAge}; samesite=lax${secure}`
}

export const setEmailVerified = (verified: boolean) => {
  if (typeof window === 'undefined') return

  const value = verified ? 'true' : 'false'
  localStorage.setItem(EMAIL_VERIFIED_KEY, value)
  const secure = window.location.protocol === 'https:' ? '; secure' : ''
  const maxAge = 60 * 60 * 24 * 7
  document.cookie = `${EMAIL_VERIFIED_KEY}=${value}; path=/; max-age=${maxAge}; samesite=lax${secure}`
}

export const clearAuthToken = () => {
  if (typeof window === 'undefined') return

  localStorage.removeItem(TOKEN_STORAGE_KEY)
  document.cookie = `${TOKEN_STORAGE_KEY}=; path=/; max-age=0; samesite=lax`
}

export const clearEmailVerified = () => {
  if (typeof window === 'undefined') return

  localStorage.removeItem(EMAIL_VERIFIED_KEY)
  document.cookie = `${EMAIL_VERIFIED_KEY}=; path=/; max-age=0; samesite=lax`
}

const normalizeApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<any>
    const status = axiosError.response?.status
    const data = axiosError.response?.data
    const message =
      data?.message ?? axiosError.message ?? 'Something went wrong'

    return {
      message,
      status,
      code: data?.code,
      data,
      errors: data?.errors,
    }
  }

  if (error instanceof Error) {
    return { message: error.message }
  }

  return { message: 'Unexpected error' }
}

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAuthToken()
  if (token) {
    config.headers = config.headers ?? {}
    if (!config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
)

export default apiClient
