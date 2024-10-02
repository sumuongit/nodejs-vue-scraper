<script setup lang="ts">
import IconCalendarSearch from '~icons/aes-light-date-time/calendar-search'
import { watch } from 'vue'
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
  {}
)

export interface DateRange {
  start: Date
  end: Date
}

const dateRange = defineModel<DateRange | null>({ required: false, default: null })
const isDatePickerShown = ref(false)
const datePickerModel = ref<Array<Date>>()

const displayDate = computed(() => {
  if (dateRange.value)
    return `${dateRange.value.start.toLocaleDateString()} - ${dateRange.value.end.toLocaleDateString()}`
  else return dateRange.value
})

function fillRange(start: Date, end: Date) {
  const range: Array<Date> = []
  const currentDate = new Date(start)
  while (currentDate <= end) {
    range.push(new Date(currentDate))
    currentDate.setDate(currentDate.getDate() + 1)
  }
  return range
}

function onDatePickerUpdate(value: unknown) {
  if (Array.isArray(value)) {
    if (value.length > 1) {
      if (dateRange.value) {
        if (dateRange.value.start !== value[0] || dateRange.value.end !== value[value.length - 1]) {
          // make sure that same value is not there
          dateRange.value = { start: value[0] as Date, end: value[value.length - 1] as Date }
        }
      } else {
        dateRange.value = { start: value[0] as Date, end: value[value.length - 1] as Date }
      }
      isDatePickerShown.value = false
    }
  }
}
function onDateRangeUpdate(n: DateRange | null) {
  if (n) {
    if (datePickerModel.value) {
      if (
        datePickerModel.value[0] !== n.start ||
        datePickerModel.value[datePickerModel.value.length - 1] !== n.end
      ) {
        // make sure value does not match
        datePickerModel.value = fillRange(n.start, n.end)
      }
    } else {
      datePickerModel.value = fillRange(n.start, n.end)
    }
  } else {
    datePickerModel.value = undefined
  }
}

watch(
  dateRange,
  (n) => {
    onDateRangeUpdate(n)
  },
  { immediate: true, deep: true }
)
watch(
  datePickerModel,
  (n) => {
    onDatePickerUpdate(n)
  },
  { deep: true }
)
</script>
<template>
  <v-menu v-model="isDatePickerShown">
    <template #activator="{ props, isActive }">
      <v-text-field
        v-bind="{ ...props, ...fieldProps }"
        :model-value="displayDate"
        :disabled="isActive || fieldProps?.disabled"
        :append-inner-icon="IconCalendarSearch"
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
        multiple="range"
        v-bind="calendarProps"
      />
    </v-defaults-provider>
  </v-menu>
</template>
