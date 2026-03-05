'use client'

import { useQuery } from '@tanstack/react-query'

import { getCurrentUser } from '@/lib/api/auth.api'
import { getAuthToken } from '@/lib/api/axios'
import type { ApiError, User } from '@/lib/api/types'
import { authKeys } from '@/lib/query-keys'

export const useCurrentUser = () => {
  const hasToken = Boolean(getAuthToken())

  return useQuery<User, ApiError>({
    queryKey: authKeys.currentUser(),
    queryFn: getCurrentUser,
    enabled: hasToken,
  })
}
