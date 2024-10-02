<script setup lang="ts">
import AeslDialog from './AeslDialog.vue'
import AeslFilePreviewCard from '../cards/AeslFilePreviewCard.vue'
withDefaults(defineProps<{ file: File; title?: string; previewConfirmTitle?: string }>(), {
  title: 'Preview'
})

const dialog = defineModel({ required: false })
</script>

<template>
  <aesl-dialog v-model="dialog" :title="title" size="xl">
    <aesl-file-preview-card :file="file">
      <template #preview-form v-if="$slots['preview-form']">
        <slot name="preview-form" />
      </template>
    </aesl-file-preview-card>
    <template #header-controls>
      <slot name="header-controls" />
    </template>
    <template #footer-controls>
      <v-defaults-provider :defaults="{
        VRow: {
          justify: 'center',
          align: 'center',
          VCol: {
            cols: 6,
            VBtn: {
              class: ['font-weight-bold']
            }
          }
        }
      }">
        <v-row>
          <v-col v-if="$slots['cancel-button']">
            <slot name="cancel-button" />
          </v-col>
          <v-col v-if="$slots['confirm-button']">
            <slot name="confirm-button" />
          </v-col>
        </v-row>
      </v-defaults-provider>
    </template>
  </aesl-dialog>
</template>
