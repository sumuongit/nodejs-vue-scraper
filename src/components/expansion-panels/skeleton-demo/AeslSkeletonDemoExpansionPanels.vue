<script setup lang="ts">
import AeslExpansionPanels from '@/components/expansion-panels/AeslExpansionPanels.vue'
import AeslCheckboxGroup from '@/components/fields/AeslCheckboxGroup.vue'

import { ref } from 'vue'

const multipleExpansion = ref(true)
const panels = ref([
  {
    id: 1,
    title: 'Basic Document',
    options: [
      {
        id: 'chk-1',
        name: 'Photo of Applicant',
        description:
          'NID card is a compulsory identity document issued to eveery bangladeshi citizen',
        isChecked: true
      },
      {
        id: 'chk-2',
        name: 'Photo of Guarantor',
        description: 'Trade License is a permission document to do trade in Bangladesh',
        isChecked: false
      }
    ],
    identifier: '',
    icon: ''
  },
  {
    id: 2,
    title: 'Bank Statement',
    options: [
      {
        id: 'chk-3',
        name: 'Bank Statement',
        description:
          'A bank statement is a document that summarizes a bank accounts financial activity over a specific period of time',
        isChecked: false
      }
    ],
    identifier: '',
    icon: ''
  },
  {
    id: 3,
    title: 'CIB Information',
    options: [
      {
        id: 'chk-4',
        name: 'CIB Info',
        description:
          'A bank statement is a document that summarizes a bank accounts financial activity over a specific period of time',
        isChecked: false
      }
    ],
    identifier: '',
    icon: ''
  }
])
</script>

<template>
  <aesl-expansion-panels :items="panels" :multiple="multipleExpansion">
    <template v-slot="{ index }">
      <aesl-checkbox-group v-model="panels[index].options"></aesl-checkbox-group>
    </template>
  </aesl-expansion-panels>
</template>
