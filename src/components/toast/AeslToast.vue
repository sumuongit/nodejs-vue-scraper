<script setup lang="ts">
import type { ToastType } from '@/composables/toast'
import IconCheckCircle from '~icons/aes-light-general/check-circle'
import IconExclamationCircle from '~icons/aes-light-sign-controls/exclamation-circle'
import IconTriangleExclamation from '~icons/aes-light-sign-controls/triangle-exclamation'
import IconInfoCircle from '~icons/aes-light-sign-controls/info-circle'
import IconTimes from '~icons/aes-light-general/times'

defineProps<{
  toastId: number
  message: string
  type: ToastType
}>()

function getToasterIcon(type: ToastType) {
  if (type === 'success') return IconCheckCircle
  else if (type === 'error') return IconExclamationCircle
  else if (type === 'warning') return IconTriangleExclamation
  else return IconInfoCircle
}
</script>
<template>
  <div class="d-flex flex-row justify-between align-center h-100">
    <div class="h-100 d-flex align-center justify-center aesl-toast-icon" :class="`is-${type}`">
      <component :is="getToasterIcon(type)" />
    </div>
    <div class="h-100 d-flex align-center aesl-toast-message">
      {{ message }}
    </div>
    <div class="h-100 d-flex align-center justify-center aesl-toast-close">
      <component :is="IconTimes" />
    </div>
  </div>
</template>
