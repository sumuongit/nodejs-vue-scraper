<script setup lang="ts">
import IconExclamationCircle from '~icons/aes-regular-sign-controls/exclamation-circle'

withDefaults(
  defineProps<{
    type?: 'info' | 'warning' | 'success' | 'error'
    title?: string
    message?: string
  }>(),
  {
    type: 'info'
  }
)
</script>

<template>
  <v-card
    class="w-100 mx-auto"
    :color="type"
    variant="tonal"
    :append-icon="IconExclamationCircle"
    :title="title || 'Attention!'"
    :text="message"
  />
</template>
