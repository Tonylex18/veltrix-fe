export type ApiError = {
  message: string
  status?: number
  code?: string
  data?: unknown
  errors?: Record<string, string[]>
}

export type ApiResponse<T> = {
  data: T
  message?: string
}

export type User = {
  id: string
  email: string
  fullName?: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
  company?: string
  role?: string
  isEmailVerified?: boolean
  referralCode?: string
}

export type AuthResponse = {
  user: User
  token?: string
  accessToken?: string
  refreshToken?: string
}

export type SigninPayload = {
  email: string
  password: string
}

export type SignupPayload = {
  fullName: string
  email: string
  phoneNumber: string
  password: string
}

export type VerifyEmailPayload = {
  email: string
  otp: string
}
