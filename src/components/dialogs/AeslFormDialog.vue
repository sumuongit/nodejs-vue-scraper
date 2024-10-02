<script setup lang="ts">
import { ref } from 'vue'
import AeslDialog from './AeslDialog.vue'
import type { VForm } from 'vuetify/components/VForm'
import { computed } from 'vue'

export interface FormDialogSubmitActionCtx {
  closeDialog: () => void
  updateFormSubmitSpinner: (state: boolean) => void
  formValidationCtx: VForm['$slots']['default'] extends ((arg: infer T) => any) | undefined
  ? T
  : never
}
const props = withDefaults(
  defineProps<{
    title: string
    submitBtnTitle?: string
    color?: string
    formValidateOn?: VForm['$props']['validateOn']
    rows?: number
    cols?: number
    disableIfInvalid?: boolean
    resetIfClosed?: boolean
  }>(),
  {
    submitBtnTitle: 'Submit',
    color: 'success',
    formValidateOn: 'blur',
    rows: 1,
    cols: 1,
    disableIfInvalid: true,
    resetIfClosed: true
  }
)
defineEmits<{
  submit: [ctx: FormDialogSubmitActionCtx]
}>()

const dialog = defineModel({ required: false, default: false })

const formSubmitSpinnerActive = ref<boolean>(false)
const updateFormSubmitSpinner: FormDialogSubmitActionCtx['updateFormSubmitSpinner'] = (state) => {
  formSubmitSpinnerActive.value = state
}

const dialogSize = computed(() => {
  if (props.cols === 2) return 'md'
  else if (props.cols === 3) return 'xl'
  else return 'tiny'
})

function resetForm(formValidationCtx: FormDialogSubmitActionCtx['formValidationCtx']) {
  return () => {
    if (props.resetIfClosed) {
      formValidationCtx.reset()
    }
  }
}
</script>

<template>
  <v-form :validate-on="formValidateOn" v-slot="validationSlotProps">
    <aesl-dialog :title="title" :size="dialogSize" :persistent="true" v-model="dialog"
      :on-close="resetForm(validationSlotProps)">
      <template #activator="slotProps">
        <slot name="activator" v-bind="slotProps" />
      </template>

      <template #header-controls>
        <slot name="header-controls" />
      </template>

      <v-container class="px-0" fluid>
        <v-row v-for="row in rows" :key="`form-modal-row-${row}`">
          <v-col v-if="$slots[`field-${row}-full`]" cols="12">
            <slot :name="`field-${row}-full`" />
          </v-col>
          <v-col v-else v-for="col in cols" :key="`form-modal-col-${col}`">
            <slot :name="`field-${row}-${col}`" />
          </v-col>
        </v-row>
      </v-container>

      <template #footer-controls="{ closeDialog }">
        <v-row align="center" justify="center">
          <v-col :cols="6">
            <v-btn class="w-100" variant="tonal" color="secondary" @click.stop="closeDialog">Cancel</v-btn>
          </v-col>
          <v-col :cols="6">
            <v-btn class="w-100" :color="color" @click="
              $emit('submit', {
                closeDialog,
                updateFormSubmitSpinner,
                formValidationCtx: validationSlotProps
              })
              " :loading="formSubmitSpinnerActive || validationSlotProps.isValidating.value" :disabled="disableIfInvalid
            ? validationSlotProps.isValid.value !== null
              ? !validationSlotProps.isValid.value
              : true
            : false
            ">{{ submitBtnTitle }}</v-btn>
          </v-col>
        </v-row>
      </template>
    </aesl-dialog>
  </v-form>
</template>
