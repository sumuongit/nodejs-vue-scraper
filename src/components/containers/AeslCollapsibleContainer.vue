<script setup lang="ts">
import type { VIcon } from 'vuetify/components'

const controlDefaults = {
  VBtn: {
    rounded: 'lg',
    size: 40
  }
}

withDefaults(
  defineProps<{
    title?: string
    icon?: VIcon['$props']['icon']
    collapsible?: boolean
    variant?: 'bordered' | 'normal'
  }>(),
  {
    collapsible: false,
    variant: 'normal'
  }
)
</script>
<template>
  <v-expansion-panel :border="variant === 'bordered'" class="aesl-collapsible-container">
    <v-expansion-panel-title>
      <div class="d-flex flex-row align-center ga-3">
        <v-icon v-if="icon" :icon="icon" size="30" color="#25314F" />
        <h3 class="text-h6">{{ title }}</h3>
      </div>

      <v-spacer />
      <div class="d-flex flex-row justify-end align-center ga-5 mr-5">
        <v-defaults-provider :defaults="controlDefaults">
          <slot name="controls" />
        </v-defaults-provider>
      </div>
    </v-expansion-panel-title>
    <v-expansion-panel-text class="py-5">
      <slot />
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<style lang="scss" scoped>
.aesl-collapsible-container {
  &.v-expansion-panel {
    border: 1px solid #d8dae5;
    border-radius: 12px;
    margin-bottom: 15px;
  }
  .v-expansion-panel-title .v-expansion-panel-title__overlay {
    background-color: #ffffff !important;
    border-bottom: 1px solid black;
  }

  &.v-expansion-panel--active {
    background-color: #ffffff !important;
    border: 1px solid #d8dae5;
    border-radius: 12px;
  }

  .v-expansion-panel-text {
    background-color: #ffffff;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  }

  .v-expansion-panel-text__wrapper {
    padding: 10px 10px 30px 10px;
  }

  &.v-expansion-panel:not(:first-child)::after {
    border-top-style: none;
    border-top-width: 0;
  }
}
</style>
