'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { signup } from '@/lib/api/auth.api'
import { setEmailVerified } from '@/lib/api/axios'
import type { ApiError, AuthResponse, SignupPayload } from '@/lib/api/types'
import { authKeys } from '@/lib/query-keys'

export const useSignup = () => {
  const queryClient = useQueryClient()

  return useMutation<AuthResponse, ApiError, SignupPayload>({
    mutationFn: signup,
    onSuccess: (data) => {
      setEmailVerified(false)
      if (data.user) {
        queryClient.setQueryData(authKeys.currentUser(), data.user)
      }
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() })
    },
  })
}
