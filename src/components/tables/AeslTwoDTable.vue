<script setup lang="ts">
import type { AeslTableCellContext } from './cells/AeslTableCell.vue'
import AeslTableCell from './cells/AeslTableCell.vue'

export interface Aesl2DPrimaryTableHeader {
  name: string
  key: string
  align?: 'left' | 'right' | 'center'
  colWidth?: string
  context?: AeslTableCellContext
  extraCtx?: Record<string, unknown>
}
export interface Aesl2DTablePrimaryHeaders extends Array<Aesl2DPrimaryTableHeader> {}
export interface Aesl2DSecondaryTableHeader {
  name: string
  key: string
}
export interface Aesl2DTableSecondaryHeaders extends Array<Aesl2DSecondaryTableHeader> {}

withDefaults(
  defineProps<{
    primaryHeaders: Aesl2DTablePrimaryHeaders
    secondaryHeaders: Aesl2DTableSecondaryHeaders
    data: Record<string, Record<string, any>>
  }>(),
  {}
)
</script>

<template>
  <table class="aesl-2d-table">
    <thead>
      <tr>
        <th
          v-for="ph in primaryHeaders"
          :key="ph.key"
          :class="`text-${ph.align}`"
          :style="{ width: ph.colWidth }"
        >
          <slot v-if="$slots['primary-header']" name="primary-header" :primary-header="ph" />
          <template v-else>
            {{ ph.name }}
          </template>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="sh in secondaryHeaders" :key="sh.key">
        <td>
          <slot v-if="$slots['secondary-header']" name="secondary-header" :secondary-header="sh" />
          <div v-else class="secondary-header">
            {{ sh.name }}
          </div>
        </td>
        <td
          v-for="ph in primaryHeaders.slice(1)"
          :key="`data-${sh.key}-${ph.key}`"
          :class="`text-${ph.align}`"
        >
          <slot
            v-if="$slots[`cell.${sh.key}.${ph.key}`]"
            :name="`cell.${sh.key}.${ph.key}`"
            :primary-header="ph"
            :secondary-header="sh"
            :data="data"
          />
          <div v-else class="table-cell">
            <aesl-table-cell :context="ph.context" :item="data[sh.key] || {}" :value-key="ph.key">
              <template #default="{ value }">
                <span
                  v-if="!$slots[`data.${sh.key}.${ph.key}`]"
                  class="text-subtitle-2 font-weight-medium"
                >
                  {{ value === undefined ? '---' : value }}
                </span>
                <slot :name="`data.${sh.key}.${ph.key}`" :value="value" />
              </template>

              <template #actions="slotProps">
                <slot name="actions" v-bind="slotProps" />
              </template>
            </aesl-table-cell>
          </div>
        </td>
      </tr>
      <tr v-if="$slots['append-row']">
        <slot name="append-row" />
      </tr>
    </tbody>
  </table>
</template>

<style lang="scss">
.aesl-2d-table {
  width: 100%;
  border-collapse: collapse;
  thead {
    th {
      text-align: left;
      padding: 5px 20px;
      font-weight: 500;
      font-size: 16px;
      color: #637381;
    }
  }
  tbody {
    tr {
      &:not(:last-child) {
        td {
          padding-bottom: 10px;
        }
      }
      td {
        &:first-child {
          padding-right: 10px;
        }
        .secondary-header,
        .table-cell {
          color: #637381;
          padding: 10px 20px;
          border: 1px solid #d8dae5;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 500;
        }

        .table-cell {
          border-left: none;
          border-right: none;
          border-radius: 0;
          font-weight: 600;
          color: #231f20;
        }

        &:nth-child(2) {
          .table-cell {
            border-top-left-radius: 4px;
            border-bottom-left-radius: 4px;
            border-left: 1px solid #d8dae5;
          }
        }

        &:last-child {
          .table-cell {
            border-top-right-radius: 4px;
            border-bottom-right-radius: 4px;
            border-right: 1px solid #d8dae5;
          }
        }
      }
    }
  }
}
</style>
