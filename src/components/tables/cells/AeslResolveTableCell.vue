<script setup lang="ts">
import type { AeslTableCellItem, AeslTableCellValueKey } from './AeslTableCell.vue'

const props = withDefaults(
  defineProps<{
    item: AeslTableCellItem
    valueKey: AeslTableCellValueKey
  }>(),
  {}
)

function resolveValue(ob = props.item, path = props.valueKey) {
  const keys = path.split('.')
  const immediateValue = ob[keys[0]]
  if (immediateValue) {
    if (keys.length === 1) {
      return immediateValue
    } else {
      if (typeof immediateValue === 'object')
        return resolveValue(immediateValue, keys.slice(1).join('.'))
      else return undefined
    }
  } else return undefined
}
</script>

<template>
  <slot :value="resolveValue()" />
</template>
