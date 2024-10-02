<script setup lang="ts">
export interface ConfirmDialogActionCtx {
  closeDialog: () => void
  updateConfirmationSpinner: (state: boolean) => void
}
withDefaults(
  defineProps<{
    confirmationMessage: string
    title: string
    actionBtnTitle?: string
    color?: string
    confirmInfo?: Array<{ title: string; value: string }>
  }>(),
  {
    actionBtnTitle: 'Confirm',
    color: 'success'
  }
)
defineEmits<{
  confirm: [ctx: ConfirmDialogActionCtx]
}>()

import { ref } from 'vue'
import AeslDialog from './AeslDialog.vue'

const dialog = defineModel({ required: false, default: false })

const confirmationSpinnerActive = ref<boolean>(false)
const updateConfirmationSpinner: ConfirmDialogActionCtx['updateConfirmationSpinner'] = (state) => {
  confirmationSpinnerActive.value = state
}
</script>

<template>
  <aesl-dialog :title="title" size="tiny" v-model="dialog">
    <template #activator="slotProps">
      <slot name="activator" v-bind="slotProps" />
    </template>

    <template #header-controls>
      <slot name="header-controls" />
    </template>

    <v-container fluid class="px-0">
      <v-row>
        <v-col cols="12">
          <h4 :class="{ 'text-center': !confirmInfo }" class="mb-0">
            {{ confirmationMessage }}
          </h4>
        </v-col>
      </v-row>

      <v-row v-if="confirmInfo" align="center" justify="start" :no-gutters="true" class="mt-5">
        <v-col v-for="item in confirmInfo" :key="item.title" cols="12">
          <v-card elevation="0" :flat="true" density="compact">
            <v-card-title class="text-subtitle-2 px-0 pb-0 pt-4">{{ item.title }}</v-card-title>
            <span>{{ item.value }}</span>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <template #footer-controls="{ closeDialog }">
      <v-row align="center" justify="center">
        <v-col :cols="6">
          <v-btn variant="tonal" color="secondary" @click.stop="closeDialog" class="w-100">Cancel</v-btn>
        </v-col>
        <v-col :cols="6">
          <v-btn class="w-100" :color="color" @click="$emit('confirm', { closeDialog, updateConfirmationSpinner })"
          :loading="confirmationSpinnerActive">{{ actionBtnTitle }}</v-btn>
        </v-col>
      </v-row>
    </template>
  </aesl-dialog>
</template>
