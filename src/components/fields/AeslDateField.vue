<script setup lang="ts">
import IconCalendar from '~icons/aes-light-date-time/calendar'
import { computed } from 'vue'
import { ref } from 'vue'
import type { VDatePicker, VTextField } from 'vuetify/components'
withDefaults(
  defineProps<{
    label: string
    fieldProps?: VTextField['$props']
    calendarProps?: VDatePicker['$props']
    rules?: VTextField['rules']
    validateOn?: VTextField['validateOn']
  }>(),
  { validateOn: 'input' }
)

const date = defineModel<Date | null>({ required: false, default: null })
const displayDate = computed(() => {
  if (date.value instanceof Date) return date.value.toLocaleDateString()
  else return date.value
})

function onDateSelect(value: unknown) {
  if (value instanceof Date) {
    date.value = value
  } else date.value = null
  isDatePickerShown.value = false
}

const isDatePickerShown = ref(false)
const datePickerModel = computed<Date | null>({
  get() {
    return date.value
  },
  set(n) {
    onDateSelect(n)
  }
})
</script>
<template>
  <v-menu v-model="isDatePickerShown">
    <template #activator="{ props, isActive }">
      <v-text-field
        v-bind="{ ...props, ...fieldProps }"
        :model-value="displayDate"
        :disabled="isActive || fieldProps?.disabled"
        :append-inner-icon="IconCalendar"
        :label="label"
        :rules="rules"
        :validate-on="validateOn"
      />
    </template>
    <v-defaults-provider :defaults="{ VBtn: { color: 'secondary' } }">
      <v-date-picker
        width="100%"
        :hide-header="true"
        color="primary"
        v-model="datePickerModel"
        elevation="3"
        class="mt-2"
        v-bind="calendarProps"
      />
    </v-defaults-provider>
  </v-menu>
</template>
