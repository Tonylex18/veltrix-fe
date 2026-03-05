export const authKeys = {
  all: ['auth'] as const,
  currentUser: () => [...authKeys.all, 'current-user'] as const,
}

export const walletKeys = {
  all: ['wallets'] as const,
  balance: (walletId?: string) =>
    walletId
      ? ([...walletKeys.all, 'balance', walletId] as const)
      : ([...walletKeys.all, 'balance'] as const),
}

export const transactionKeys = {
  all: ['transactions'] as const,
  list: (filters?: string) =>
    ([...transactionKeys.all, 'list', filters ?? 'all'] as const),
}
