<script setup lang="ts">
import { ref } from 'vue'
import { required, email as emailValidation } from '@/plugins/validation-rules'
import { useAeslToast } from '@/composables/toast'
import { useApi } from '@/composables/api'
import AeslForm from './AeslForm.vue'
import AeslAuthFormFooter from '../footers/AeslAuthFormFooter.vue'

const email = ref('')

const { showSuccess, showError } = useAeslToast()

function onSendEmailSuccess() {
  showSuccess('An email has been sent to change your password.')
}

const { execute, isLoading } = useApi('/forgot-password', 'POST', {
  onSuccess: onSendEmailSuccess,
  onError: showError
})

async function submitEmail() {
  const requestBody = {
    emailAddress: email.value
  }
  await execute({
    data: requestBody
  })
}
</script>
<template>
  <aesl-form
    validate-on="lazy input"
    title="Forgot Password"
    sub-title="Enter your registered email address"
  >
    <v-text-field v-model="email" label="Email" :rules="[required, emailValidation]" />
    <template #form-controls="{ isValid }">
      <aesl-auth-form-footer
        query-text="Remembered your password?"
        :query-suggestion="{ title: 'Sign In', link: '/login' }"
      >
        <v-btn
          @click="submitEmail"
          :loading="isLoading"
          :disabled="isValid.value !== null ? !isValid.value : true"
          >Submit</v-btn
        >
      </aesl-auth-form-footer>
    </template>
  </aesl-form>
</template>
