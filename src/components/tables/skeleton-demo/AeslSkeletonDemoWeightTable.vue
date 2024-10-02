<script setup lang="ts">
import { ref } from 'vue'
import AeslWeightTable from '../AeslWeightTable.vue'

const tableTitle = 'Financial Risk'

const weights = ref([
  {
    name: 'Sales in BDT Crore',
    value: 2.0
  },
  {
    name: 'Age of Business in Year',
    value: 3.0
  },
  {
    name: 'Business Outlook',
    value: 2.0
  },
  {
    name: 'Industry Growth',
    value: 1.0
  },
  {
    name: 'Market Competition',
    value: 3.0
  },
  {
    name: 'Entry/Exit Barrier',
    value: 2.0
  },
  {
    name: 'Level of Technology/Service',
    value: 2.0
  },
  {
    name: 'Infrastructure Facility',
    value: 1.0
  },
  {
    name: 'Government Policy towards Industry',
    value: 1.0
  },
  {
    name: 'Nature of Product And Potentialities/Social Desirability',
    value: 1.0
  },
  {
    name: 'Dependency on Suppliers/Clients',
    value: 1.0
  },
  {
    name: 'Trade Mark/Patent/Copy Right/Franchise/Dealership',
    value: 1.0
  },
  {
    name: 'Marketing Strategy',
    value: 1.0
  }
])
</script>

<template>
  <aesl-weight-table
    :title="tableTitle"
    v-model:weights="weights"
    :required-total="21"
    :total-weight="80"
  />
</template>
