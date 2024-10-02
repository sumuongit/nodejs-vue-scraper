<script setup lang="ts">
import { useDefaults } from 'vuetify'
import AeslCheckbox from '@/components/fields/AeslCheckbox.vue'

export interface AeslCheckboxItem {
  id: string
  name: string
  description: string
  isChecked: boolean
}
const options = defineModel<AeslCheckboxItem[]>({
  required: true,
  default: []
})

useDefaults()
</script>

<template>
  <v-row>
    <v-col v-for="option in options" :key="option.id" cols="12" md="6">
      <aesl-checkbox
        :id="option.id"
        :label="option.name"
        :description="option.description"
        v-model="option.isChecked"
      >
      </aesl-checkbox>
    </v-col>
  </v-row>
</template>

<style scoped></style>
