<script setup lang="ts"></script>
<template>
  <v-expansion-panels class="aesl-collapsible-containers">
    <slot />
  </v-expansion-panels>
</template>

<style lang="scss" scoped>
.aesl-collapsible-containers {
  &.v-expansion-panels:not(.v-expansion-panels--variant-accordion)
    > :not(:first-child):not(:last-child):not(.v-expansion-panel--active):not(
      .v-expansion-panel--after-active
    ),
  &.v-expansion-panels:not(.v-expansion-panels--variant-accordion)
    > :last-child:not(:first-child):not(.v-expansion-panel--active):not(
      .v-expansion-panel--after-active
    ) {
    border-top-left-radius: 12px !important;
    border-top-right-radius: 12px !important;
  }
  &.v-expansion-panels:not(.v-expansion-panels--variant-accordion)
    > :not(:first-child):not(:last-child):not(.v-expansion-panel--active):not(
      .v-expansion-panel--before-active
    ),
  &.v-expansion-panels:not(.v-expansion-panels--variant-accordion)
    > :first-child:not(:last-child):not(.v-expansion-panel--active):not(
      .v-expansion-panel--before-active
    ) {
    border-bottom-left-radius: 12px !important;
    border-bottom-right-radius: 12px !important;
  }
}
</style>
