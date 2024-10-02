<script setup lang="ts">
import AeslUserAvatar from '@/components/avatars/AeslUserAvatar.vue'
import { useDefaults } from 'vuetify'
import { defaults as aeslMenuDefaults } from '@/plugins/vuetify/menu'
import { useUserStore } from '@/stores/user'
import { computed } from 'vue'
import { useApi } from '@/composables/api'
import { useAeslToast } from '@/composables/toast'
import { useRouter } from 'vue-router'
import IconSettings from '~icons/aes-light-general/settings'
import IconLogOut from '~icons/aes-light-general/log-out'
import { useLocalStorage } from '@vueuse/core'

const userStore = useUserStore()
const name = computed(() => userStore.user?.firstName + ' ' + userStore.user?.lastName)
const role = computed(() => {
  if (userStore.user?.roles.includes('SYS_ADMIN')) return 'System Admin'
  else if (userStore.user?.roles.length) return userStore.user?.roles[0]
  else return 'Normal User'
})

const { showSuccess, showError } = useAeslToast()
const router = useRouter()

// const { execute: logoutUser, isLoading: isLoggingOut } = useApi('/log-out', 'POST', {
//   onSuccess() {
//     showSuccess('Logout successful!')
//     // clear user store before routing to login page
//     // this is IMPORTANT for redirecting to the login page (route middleware)
//     userStore.$reset()
//     router.push('/login')
//   },
//   onError(e) {
//     showError(e)
//   }
// })

function logoutUser() {
  console.log("logging out")
  const token = useLocalStorage('token', '');
  token.value = undefined;
  router.push('/login')
}

useDefaults()
</script>

<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn v-bind="props">
        <aesl-user-avatar color="primary" />
      </v-btn>
    </template>
    <v-card :elevation="2" rounded="lg" class="mt-4 pa-2">
      <template #title>
        <v-sheet rounded="lg" color="#F4F6F8" :min-width="300" :min-height="100" class="mb-4">
          <div class="d-flex flex-row align-center justify-start w-100 h-100 px-4">
            <aesl-user-avatar color="primary" :size="70" />
            <div class="d-flex flex-column align-left justify-start px-5">
              <span class="text-subtitle-1 font-weight-bold">{{ name }}</span>
              <span class="text-body-2">{{ role }}</span>
            </div>
          </div>
        </v-sheet>
      </template>
      <template #subtitle>Information</template>
      <template #item>
        <v-defaults-provider :defaults="aeslMenuDefaults.AeslUserDropdownMenu">
          <v-list>
            <v-list-item
              title="Change Password"
              :prepend-icon="IconSettings"
              to="/profile/change-password"
            />
            <v-list-item
              title="Logout"
              :prepend-icon="IconLogOut"
              base-color="error"
              @click="logoutUser()"
            />
          </v-list>
        </v-defaults-provider>
      </template>
    </v-card>
  </v-menu>
</template>
