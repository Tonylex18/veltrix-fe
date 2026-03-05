import apiClient from './axios'
import type {
  ApiResponse,
  AuthResponse,
  SigninPayload,
  SignupPayload,
  User,
  VerifyEmailPayload,
} from './types'

type MaybeWrapped<T> = T | ApiResponse<T>

const unwrap = <T>(payload: MaybeWrapped<T>) => {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return payload.data as T
  }
  return payload as T
}

export const signin = async (payload: SigninPayload): Promise<AuthResponse> => {
  const { data } = await apiClient.post<MaybeWrapped<AuthResponse>>(
    '/sign-in',
    payload,
  )
  return unwrap<AuthResponse>(data)
}

export const signup = async (payload: SignupPayload): Promise<AuthResponse> => {
  const { data } = await apiClient.post<MaybeWrapped<AuthResponse>>(
    '/sign-up',
    payload,
  )
  return unwrap<AuthResponse>(data)
}

export const verifyEmail = async (
  payload: VerifyEmailPayload,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<MaybeWrapped<AuthResponse>>(
    '/verify-email',
    payload,
  )
  return unwrap<AuthResponse>(data)
}

export const getCurrentUser = async (): Promise<User> => {
  const { data } = await apiClient.get<MaybeWrapped<User>>('/get-current-user')
  const unwrapped = unwrap<User>(data) as any
  if (unwrapped && typeof unwrapped === 'object' && 'user' in unwrapped) {
    return unwrapped.user as User
  }
  return unwrapped as User
}

export const logout = async (): Promise<void> => {
  await apiClient.post('/auth/logout')
}
