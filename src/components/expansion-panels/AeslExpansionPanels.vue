<script setup lang="ts">
import { defineProps, type FunctionalComponent, type SVGAttributes } from 'vue'
import { useDefaults } from 'vuetify'
import type { AeslCheckboxItem } from '../fields/AeslCheckboxGroup.vue'
export interface AeslExpansionPanelItem extends Record<string, unknown> {
  id: number
  title: string
  identifier?: string
  logo?: string
  prependIcon?: FunctionalComponent<SVGAttributes, {}, any, {}>
  options?: AeslCheckboxItem[]
  isChecked?: boolean
}
withDefaults(
  defineProps<{
    multiple: boolean
    selectable?: boolean
  }>(),
  { selectable: false }
)

const items = defineModel<AeslExpansionPanelItem[]>('items', { required: true, default: [] })

useDefaults()
</script>

<template>
  <v-expansion-panels :multiple="multiple" class="aesl-expansion-panels" variant="accordion">
    <v-expansion-panel v-for="(item, index) in items" :key="item.id">
      <v-expansion-panel-title>
        <div class="d-flex flex-row align-center">
          <v-checkbox
            v-if="selectable"
            class="mr-5"
            v-model="item.isChecked"
          />
          <div v-if="item.logo" class="mr-5">
            <v-img :src="item.logo" width="40"></v-img>
          </div>
          <div v-if="item.prependIcon" class="text-disabled mr-5">
            <v-icon :icon="item.prependIcon" size="40" />
          </div>
          <span class="text-h6 font-weight-medium">
            {{ item.title }}
          </span>
        </div>
        <v-spacer />
        <div class="d-flex flex-row justify-end align-center ga-5 mr-5">
          <slot name="controls" :item="item" :index="index" />
        </div>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <slot :item="item" :index="index"></slot>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<style lang="scss">
.aesl-expansion-panels {
  .v-expansion-panel {
    border-radius: 4px !important;
  }
  &.v-expansion-panels--variant-accordion > :not(:first-child):not(:last-child) {
    border-radius: 4px !important;
  }

  .v-input__details {
    display: none;
  }

  .v-expansion-panel-title .v-expansion-panel-title__overlay {
    background-color: #f8f8f8;
    border-bottom: 1px solid black;
  }

  .v-expansion-panel--active {
    background-color: #f8f8f8;
    border: 1px solid #d8dae5;
    border-radius: 4px;
  }

  .v-expansion-panel {
    background-color: #f8f8f8;
    border: 1px solid #d8dae5;
    border-radius: 4px;
    margin-bottom: 20px;
  }

  .v-expansion-panel-text {
    background-color: #ffffff;
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
  }

  .v-expansion-panel-text__wrapper {
    padding: 10px 10px 30px 10px;
  }

  .v-expansion-panel:not(:first-child)::after {
    border-top-style: none;
    border-top-width: 0;
  }
}
</style>
