'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { verifyEmail } from '@/lib/api/auth.api'
import type { ApiError, AuthResponse, VerifyEmailPayload } from '@/lib/api/types'
import { authKeys } from '@/lib/query-keys'

export const useVerifyEmail = () => {
  const queryClient = useQueryClient()

  return useMutation<AuthResponse, ApiError, VerifyEmailPayload>({
    mutationFn: verifyEmail,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.setQueryData(authKeys.currentUser(), data.user)
      }
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() })
    },
  })
}
