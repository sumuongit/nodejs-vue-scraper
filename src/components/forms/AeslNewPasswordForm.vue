<script setup lang="ts">
import {
  required,
  password as passwordValidation,
  confirmPassword as confirmPasswordValidation
} from '@/plugins/validation-rules'
import { useRoute } from 'vue-router'
import { useAeslToast } from '@/composables/toast'
import { useApi } from '@/composables/api'
import AeslForm from './AeslForm.vue'
import AeslSecretField from '../fields/AeslSecretField.vue'
import AeslAuthFormFooter from '../footers/AeslAuthFormFooter.vue'
import { ref } from 'vue'
import router from '@/router'

const password = ref('')
const confirmPassword = ref('')

const route = useRoute()

const { showSuccess, showError } = useAeslToast()

function onInvalidToken() {
  router.push('/login')
}

const { execute: checkIfValidToken, isLoading: isLoadingCompleted } = useApi(
  `/verify/reset-password-token?token=${route.params.token}`,
  'POST',
  {
    onError: onInvalidToken
  }
)

checkIfValidToken()

function onChangePasswordSuccess() {
  showSuccess('Password has been changed successfully.')
}

const { execute, isLoading } = useApi(`/reset-password?token=${route.params.token}`, 'POST', {
  onSuccess: onChangePasswordSuccess,
  onError: showError
})

async function changePassword() {
  const requestBody = {
    password: password.value
  }
  await execute({
    data: requestBody
  })
}
</script>
<template>
  <v-progress-circular
    v-if="isLoadingCompleted"
    indeterminate
    :size="100"
    :width="5"
  ></v-progress-circular>
  <aesl-form
    v-else
    validate-on="lazy input"
    title="Setup New Password"
    sub-title="Enter your new password"
  >
    <aesl-secret-field
      v-model="password"
      label="New Password"
      :rules="[required, passwordValidation]"
    />
    <aesl-secret-field
      v-model="confirmPassword"
      label="Confirm New Password"
      :rules="[required, confirmPasswordValidation(password)]"
    />
    <template #form-controls="{ isValid }">
      <aesl-auth-form-footer
        query-text="Have you already reset the password?"
        :query-suggestion="{ title: 'Sign In', link: '/login' }"
      >
        <v-btn
          @click="changePassword"
          class="w-100"
          :loading="isLoading"
          :disabled="isValid.value !== null ? !isValid.value : true"
        >
          Save
        </v-btn>
      </aesl-auth-form-footer>
    </template>
  </aesl-form>
</template>
