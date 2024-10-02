import { defineStore } from 'pinia'
import type { Auth } from '@/typings/auth'
import { useAeslToast } from '@/composables/toast'
import router from '@/router'
import { useApi } from '@/composables/api'

const { showSuccess, showError } = useAeslToast()

function onAuthSuccess(data: Auth) {
  // on successful authentication
  // store the user jwt in localstorage
  //console.log( "this :",data.jwt)
  localStorage.setItem('token', data.jwt)
  // show success toaster
  showSuccess('Login successfull!')
  // redirect to home page
  router.push('/')
}

export const useAuthStore = defineStore('auth', () => {
  const {
    execute: authenticateUser,
    data: auth,
    isLoading: isAuthenticating
  } = useApi<Auth>('/api/v1/auth/login', 'POST', {
    onSuccess: (data: any) => {
      console.log(data.token);
      localStorage.setItem('token', data.token)
      router.push('/')
    },
    onError: showError
  })

  return {
    auth,
    isAuthenticating,
    authenticateUser
  }
})
