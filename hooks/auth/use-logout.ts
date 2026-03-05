'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { logout } from '@/lib/api/auth.api'
import { clearAuthToken, clearEmailVerified } from '@/lib/api/axios'
import type { ApiError } from '@/lib/api/types'
import { authKeys } from '@/lib/query-keys'

export const useLogout = () => {
  const queryClient = useQueryClient()

  return useMutation<void, ApiError, void>({
    mutationFn: logout,
    onSuccess: () => {
      clearAuthToken()
      clearEmailVerified()
      queryClient.removeQueries({ queryKey: authKeys.currentUser() })
    },
  })
}
