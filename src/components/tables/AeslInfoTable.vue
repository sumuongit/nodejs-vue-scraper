<script setup lang="ts">
import { computed } from 'vue'
import AeslTableCell, { type AeslTableCellContext } from './cells/AeslTableCell.vue'

export interface AeslInfoTableHeader {
  name: string
  key: string
  context?: AeslTableCellContext
}
export type AeslInfoTableHeaders = Array<AeslInfoTableHeader>
export type AeslInfoTableInfo = Record<string, unknown>

const props = withDefaults(
  defineProps<{
    headers: AeslInfoTableHeaders
    info: AeslInfoTableInfo
    loading?: boolean
    cols?: number
  }>(),
  { cols: 1 }
)

const rowWiseCols = computed(() => {
  let newArr = []
  let subArr = []
  let arrayI = 0
  while (arrayI < props.headers.length) {
    subArr.push(props.headers[arrayI])
    if (subArr.length >= props.cols) {
      newArr.push(subArr)
      subArr = []
    }
    arrayI++
  }
  if (subArr.length) {
    newArr.push(subArr)
  }
  return newArr
})
</script>
<template>
  <table cellspacing="0" class="aesl-info-table">
    <tr v-for="(headerGroups, rowI) in rowWiseCols" :key="rowI">
      <template v-for="header in headerGroups" :key="header.key">
        <td class="text-body-1 font-weight-medium">{{ header.name }}</td>
        <td class="text-body-1 font-weight-bold">
          <v-skeleton-loader type="table-row" :loading="loading">
            <slot :name="`info.${header.key}`" :info="info" :header="header" />
            <aesl-table-cell
              v-if="!$slots[`info.${header.key}`]"
              :context="header.context"
              :item="info"
              :value-key="header.key"
            >
              <template #default="{ value }">
                {{ value }}
              </template>
            </aesl-table-cell>
          </v-skeleton-loader>
        </td>
      </template>
    </tr>
  </table>
</template>

<style lang="scss" scoped>
table.aesl-info-table {
  width: 100%;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 10px;
  tr {
    td {
      border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
      padding: 20px 30px;
    }
    &:last-child {
      td {
        border-bottom: none;
      }
    }
  }
}
</style>
