'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { signin } from '@/lib/api/auth.api'
import type { ApiError, AuthResponse, SigninPayload } from '@/lib/api/types'
import { authKeys } from '@/lib/query-keys'

export const useSignin = () => {
  const queryClient = useQueryClient()

  return useMutation<AuthResponse, ApiError, SigninPayload>({
    mutationFn: signin,
    onSuccess: (data) => {
      if (data.user) {
        queryClient.setQueryData(authKeys.currentUser(), data.user)
      }
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() })
    },
  })
}
