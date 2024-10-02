<script setup lang="ts">
import { required, email as emailValidation } from '@/plugins/validation-rules'
import AeslForm from './AeslForm.vue'
import AeslSecretField from '../fields/AeslSecretField.vue'
import AeslAuthFormFooter from '../footers/AeslAuthFormFooter.vue'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const email = ref('')
const password = ref('')

// sign in logic
const authStore = useAuthStore()
async function signIn() {
  try {
    await authStore.authenticateUser({
      data: {
        email: email.value,
        password: password.value
      }
    })
  } catch (e) {
    console.log('Authentication api failed')
  }
}
</script>
<template>
  <aesl-form validate-on="lazy input" title="Sign In" sub-title="Sing in to your account">
    <v-text-field v-model="email" label="Email" :rules="[required, emailValidation]" />
    <aesl-secret-field v-model="password" label="Password" :rules="[required]" />
    <template #form-controls="{ isValid }">
      <aesl-auth-form-footer
        query-text="Can't remember your password?"
        :query-suggestion="{ title: 'Forgot Password', link: '/login/forgot-password' }"
      >
        <v-btn
          @click="signIn"
          :loading="authStore.isAuthenticating"
          :disabled="isValid.value !== null ? !isValid.value : true"
        >
          Sign In
        </v-btn>
      </aesl-auth-form-footer>
    </template>
  </aesl-form>
</template>
