import { useApi } from '@/composables/api'
import type { User } from '@/typings/user'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const {
    execute: fetchAndStoreUser,
    data: user,
    isLoading: isUserFetching,
    error: userFetchError,
    isFinished: isUserFetchingFinished
  } = useApi<User>('/logged-in-user', 'GET')

  function $reset() {
    user.value = undefined
    isUserFetching.value = false
    userFetchError.value = undefined
    isUserFetchingFinished.value = false
  }

  return {
    user,
    fetchAndStoreUser,
    isUserFetching,
    userFetchError,
    isUserFetchingFinished,
    $reset
  }
})
