<script setup lang="ts">
import { defineProps, defineModel } from 'vue'
import { useDefaults } from 'vuetify'
import type { VCheckbox } from 'vuetify/components'

withDefaults(
  defineProps<{
    id: string
    label: string
    description: string
    rules?: Array<any>
    validate?: VCheckbox['validateOn']
  }>(),
  { validate: 'blur' }
)

const isChecked = defineModel({ required: false, default: false })

useDefaults()
</script>

<template>
  <div class="d-flex flex-column aesl-checkbox">
    <v-checkbox
      :id="id"
      :label="label"
      :description="description"
      v-model="isChecked"
      :rules="rules"
      :validate-on="validate"
    ></v-checkbox>
    <div class="text-grey-lighten-1 ml-10 text-description">{{ description }}</div>
  </div>
</template>

<style lang="scss">
.aesl-checkbox {
  .v-label {
    color: #000;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 28px;
    opacity: 1;
  }

  .text-description {
    color: rgba(0, 0, 0, 0.5) !important;
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: normal;
  }
}
</style>
