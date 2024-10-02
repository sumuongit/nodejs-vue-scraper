<script setup lang="ts">
import AeslResolveTableCell from './AeslResolveTableCell.vue'
import AeslTableCellFileLink from './AeslTableCellFileLink.vue'
import AeslTableCellFile from './AeslTableCellFile.vue'

export interface AeslTableCellContext {
  type: 'link' | 'chip' | 'action' | 'file' | 'file-link'
  to?: (item: any) => any
  color?: (item: any) => string
  url?: (item: any) => string
  file?: (item: any) => File
}
export type AeslTableCellItem = Record<string, any>
export type AeslTableCellValueKey = string

withDefaults(
  defineProps<{
    context?: AeslTableCellContext
    item: AeslTableCellItem
    valueKey: AeslTableCellValueKey
  }>(),
  {}
)
</script>
<template>
  <aesl-resolve-table-cell :item="item" :value-key="valueKey">
    <template #default="{ value: resolveValue }">
      <!-- link type cell -->
      <!-- eslint-disable-next-line vue/valid-v-for -->
      <router-link
        v-if="context?.type === 'link'"
        :to="context?.to && context?.to(item)"
        class="text-subtitle-1 font-weight-medium"
      >
        {{ resolveValue }}
      </router-link>
      <!-- chip type cell -->
      <!-- eslint-disable-next-line vue/valid-v-for -->
      <v-chip
        v-else-if="context?.type === 'chip'"
        :pill="true"
        rounded="xl"
        :color="context?.color && context?.color(item)"
        class="text-subtitle-2 font-weight-medium"
      >
        {{ resolveValue }}
      </v-chip>
      <!-- action cell -->
      <!-- eslint-disable-next-line vue/require-v-for-key -->
      <span
        v-else-if="context?.type === 'action'"
        class="d-flex flex-row align-center justify-center ga-2"
      >
        <!-- action buttons goes here -->
        <slot name="actions" v-bind="{ item }" />
      </span>
      <!-- file cell -->
      <!-- eslint-disable-next-line vue/require-v-for-key -->
      <aesl-table-cell-file
        v-else-if="context?.type === 'file' && context?.file"
        :file="context?.file(item)"
        :title="resolveValue"
      />
      <!-- file link cell -->
      <!-- eslint-disable-next-line vue/require-v-for-key -->
      <aesl-table-cell-file-link v-else-if="context?.type === 'file-link'" :link="resolveValue" />
      <!-- normal cell -->
      <!-- eslint-disable-next-line vue/require-v-for-key -->
      <slot v-else :value="resolveValue" />
    </template>
  </aesl-resolve-table-cell>
</template>
