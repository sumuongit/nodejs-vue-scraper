<script setup lang="ts">
import IconFileCopy from '~icons/aes-light-files/file-copy'
import IconRotate from '~icons/aes-light-arrows/rotate'
import { useApi } from '@/composables/api'
import { useAeslToast } from '@/composables/toast'
import { useClipboard } from '@vueuse/core'
import { watch } from 'vue'

const props = defineProps<{
  fieldLabel: string
  apiEndPoint: string
}>()

const value = defineModel({
  required: true,
  default: ''
})

const { execute: generateValue, isLoading: isValueGenerating } = useApi(props.apiEndPoint, 'GET', {
  onSuccess(data) {
    value.value = data
  }
})

const { copy, copied } = useClipboard({ legacy: true })
const { showInfo } = useAeslToast()
watch(copied, (n) => {
  if (n) {
    showInfo('Value copied to clipboard!')
  }
})
</script>

<template>
  <v-text-field
    v-model="value"
    :label="fieldLabel"
    :loading="isValueGenerating"
    :disabled="isValueGenerating"
    validate-on="input"
  >
    <template #append-inner>
      <v-btn
        :icon="IconFileCopy"
        density="compact"
        variant="plain"
        color="secondary"
        @click.prevent="value && copy(value)"
      />
      <v-btn
        :icon="IconRotate"
        density="compact"
        variant="plain"
        color="secondary"
        @click.prevent="generateValue"
      />
    </template>
  </v-text-field>
</template>
