<script setup lang="ts">
import AeslFormDialog from '@/components/dialogs/AeslFormDialog.vue'
import { useAeslToast } from '@/composables/toast'
import AeslFilePreviewDialog from '@/components/dialogs/AeslFilePreviewDialog.vue'

withDefaults(
  defineProps<{
    title?: string
    fileTitle?: string
    acceptFormat?: string
  }>(),
  {
    title: 'File upload',
    fileTitle: 'File',
    acceptFormat: '.pdf'
  }
)

const file = defineModel<File | undefined>('file', { required: true })

const { showWarning } = useAeslToast()

const uploadFormDialog = defineModel({ default: false })
const previewDialog = defineModel('previewDialog', { default: false })

function closeModal() {
  uploadFormDialog.value = false
  previewDialog.value = false
  file.value = undefined
}

function previewFile() {
  if (file.value) {
    uploadFormDialog.value = false
    previewDialog.value = true
  } else {
    showWarning('Please select a file')
  }
}

function previousStep() {
  previewDialog.value = false
  uploadFormDialog.value = true
}
</script>

<template>
  <aesl-form-dialog
    v-model="uploadFormDialog"
    :title="title"
    :rows="1"
    :cols="1"
    color="primary"
    submit-btn-title="Next"
    @submit="previewFile"
  >
    <template #activator="slotProps">
      <slot name="activator" v-bind="slotProps" />
    </template>

    <template #field-1-1>
      <v-file-input v-model="file" :label="fileTitle" :accept="acceptFormat" />
    </template>
  </aesl-form-dialog>
  <aesl-file-preview-dialog v-if="file" v-model="previewDialog" :file="file" :persistent="true">
    <template #header-controls>
      <slot name="header-controls" />
    </template>
    <template #preview-form v-if="$slots['preview-form']">
      <slot name="preview-form" />
    </template>
    <template #cancel-button>
      <v-btn variant="tonal" color="secondary" @click.prevent="previousStep">Previous</v-btn>
    </template>
    <template #confirm-button>
      <slot name="confirm-button" :close-modal="closeModal" />
    </template>
  </aesl-file-preview-dialog>
</template>
