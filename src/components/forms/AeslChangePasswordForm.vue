<script setup lang="ts">
import {
  required,
  password as passwordValidation,
  confirmPassword as confirmPasswordValidation
} from '@/plugins/validation-rules'
import { useAeslToast } from '@/composables/toast'
import { useApi } from '@/composables/api'
import AeslForm from './AeslForm.vue'
import AeslSecretField from '../fields/AeslSecretField.vue'
import AeslAuthFormFooter from '../footers/AeslAuthFormFooter.vue'
import { ref } from 'vue'

const newPassword = ref('')
const confirmPassword = ref('')

const { showSuccess, showError } = useAeslToast()

function onChangePasswordSuccess() {
  showSuccess('Password has been changed successfully.')
}

const { execute, isLoading } = useApi(`/change-password`, 'PUT', {
  onSuccess: onChangePasswordSuccess,
  onError: showError
})

async function changePassword() {
  const requestBody = {
    password: newPassword.value
  }
  await execute({
    data: requestBody
  })
}
</script>
<template>
  <v-sheet :width="500" class="flex-column pa-10 ga-10">
    <aesl-form validate-on="lazy input" title="Change Password" sub-title="">
      <aesl-secret-field
        v-model="newPassword"
        label="New Password"
        :rules="[required, passwordValidation]"
      />
      <aesl-secret-field
        v-model="confirmPassword"
        label="Confirm New Password"
        :rules="[required, confirmPasswordValidation(newPassword)]"
      />
      <template #form-controls="{ isValid }">
        <aesl-auth-form-footer query-text="" :query-suggestion="{ title: '', link: '' }">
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
  </v-sheet>
</template>
