<script setup lang="ts">
import AeslSecretField from '@/components/fields/AeslSecretField.vue'
import AeslDateField from '@/components/fields/AeslDateField.vue'
import AeslDateRangeField from '@/components/fields/AeslDateRangeField.vue'
import AeslSkeletonDemoExpansionPanels from '@/components/expansion-panels/skeleton-demo/AeslSkeletonDemoExpansionPanels.vue'
import AeslPhoneNumberField from '@/components/fields/AeslPhoneNumberField.vue'
import { ref } from 'vue'
import { required } from '@/plugins/validation-rules'

const secret = ref('')
const phone = ref('');
const selectOptions = [
  { title: 'Option 1', value: 'op1' },
  { title: 'Option 2', value: 'op2' }
]
const singleDate = ref()
const dateRange = ref({
  start: new Date('01-06-2023'),
  end: new Date('01-12-2023')
})
</script>

<template>
  <v-container fluid>
    <v-row align="center">
      <v-col cols="3">
        <v-text-field label="Email" />
      </v-col>
      <v-col cols="3">
        <aesl-secret-field label="Password" v-model="secret" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="3">
        <v-select label="Select" :items="selectOptions" />
      </v-col>
      <v-col cols="3">
        <v-autocomplete label="Select with search" :items="selectOptions" />
      </v-col>
      <v-col cols="3">
        <v-combobox label="Select with search (custom value)" :items="selectOptions" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="3">
        <aesl-phone-number-field v-model="phone"/>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="3">
        <v-file-input label="File" />
      </v-col>
      <v-col cols="3">
        <v-multi-file-input label="Multi File" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="3">
        <aesl-date-field label="Pick Date" v-model="singleDate" :rules="[required]" />
      </v-col>
      <v-col cols="3">
        <aesl-date-range-field
          label="Pick Date Range"
          v-model="dateRange"
          :field-props="{ disabled: false }"
          :calendar-props="{ min: '01-05-2023', max: '02-16-2023' }"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <aesl-skeleton-demo-expansion-panels></aesl-skeleton-demo-expansion-panels>
      </v-col>
    </v-row>
  </v-container>
</template>
