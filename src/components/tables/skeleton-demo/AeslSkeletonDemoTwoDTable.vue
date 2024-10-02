<script setup lang="ts">
import AeslTwoDTable, {
  type Aesl2DTablePrimaryHeaders,
  type Aesl2DTableSecondaryHeaders
} from '../AeslTwoDTable.vue'

const primaryHeaders: Aesl2DTablePrimaryHeaders = [
  { name: 'Consideration of Criteria', key: 'considerationCriteria' },
  { name: 'Weight %', key: 'weight', align: 'center' },
  { name: 'Grade', key: 'grade', align: 'center' },
  { name: 'Score', key: 'score', align: 'center' }
]
const secondaryHeaders: Aesl2DTableSecondaryHeaders = [
  {
    name: 'Year of Establishment',
    key: 'yearEstablished'
  },
  {
    name: 'Legal Documentation',
    key: 'legalDocumentation'
  },
  {
    name: 'Type of Business',
    key: 'typeOfBusiness'
  },
  {
    name: 'Client List & Customer Reference',
    key: 'clientListCustomerReference'
  },
  {
    name: 'Organization Profile',
    key: 'organizationProfile'
  },
  {
    name: 'No of Employee',
    key: 'noOfEmployee'
  },
  {
    name: 'Capacity / Strength',
    key: 'capacityStrength'
  }
]

const data = {
  yearEstablished: {
    weight: 5,
    grade: 6,
    score: 1.5
  },
  legalDocumentation: {
    weight: 10,
    grade: 5,
    score: 3
  },
  organizationProfile: {
    weight: 3,
    grade: 2,
    score: 2
  }
}
</script>
<template>
  <aesl-two-d-table
    :primary-headers="primaryHeaders"
    :secondary-headers="secondaryHeaders"
    :data="data"
  >
  </aesl-two-d-table>
</template>
