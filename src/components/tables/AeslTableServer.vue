<script setup lang="ts" generic="ListItem extends AeslTableCellItem">
import { ref } from 'vue'
import { useDefaults } from 'vuetify'
import type { VDataTableServer } from 'vuetify/components'
import AeslPagination from '../pagination/AeslPagination.vue'
import AeslTableColumnSearch, { type SearchColumnCtx } from '../fields/AeslTableColumnSearch.vue'
import AeslTabs, { type TabOption } from '../tabs/AeslTabs.vue'
import AeslHeader from '../headers/AeslHeader.vue'
import AeslTableCell, { type AeslTableCellItem } from './cells/AeslTableCell.vue'
import { useApi, type ApiMethod, type ApiOptions } from '@/composables/api'
import { watch } from 'vue'
import { useDebounceFn } from '@vueuse/core'

export interface AeslTableServerFetchCtx {
  url: string
  method: ApiMethod
  options?: ApiOptions
}

const props = withDefaults(
  defineProps<{
    title?: string
    headers: VDataTableServer['headers']
    searchable?: boolean
    paginationPageOptions?: number[]
    switchOptions?: Array<TabOption>
    activeTab?: string
    variant?: 'plain' | 'rounded' | 'inner'
    fetchCtx: AeslTableServerFetchCtx
  }>(),
  {
    searchable: false,
    paginationPageOptions: () => [5, 10, 15, 20],
    variant: 'plain'
  }
)

const search = ref<SearchColumnCtx>({
  column: undefined,
  text: ''
})
const page = ref<number>(1)
const noOfItemsPerPage = defineModel('itemsPerPage', { required: false, default: 10 })
const activeTabOption = defineModel('activeTab', { required: false })

const {
  execute: fetchItems,
  isLoading: isFetchingItems,
  data: items
} = useApi<{
  content: Array<ListItem>
  totalElements: number
}>(props.fetchCtx.url, props.fetchCtx.method, props.fetchCtx.options)

async function loadItems(ctx: Record<string, any>) {
  fetchItems({
    params: {
      page: Math.max(ctx.page - 1, 0),
      size: ctx.itemsPerPage,
      ...(props.searchable && ctx.search?.column && ctx.search?.text
        ? { searchParamKey: ctx.search.column, searchParamValue: ctx.search.text }
        : {})
    }
  })
}

const loadSearchItems = useDebounceFn((ctx: Record<string, any>) => {
  loadItems(ctx)
}, 400)

watch(
  () => search.value.text,
  (n) => {
    loadSearchItems({
      page: page.value,
      itemsPerPage: noOfItemsPerPage.value,
      search: {
        column: search.value.column,
        text: n
      }
    })
  }
)

async function reload() {
  page.value = 1
  search.value.column = undefined
  search.value.text = ''
  loadItems({
    page: 1,
    itemsPerPage: noOfItemsPerPage.value
  })
}

defineExpose({
  reload
})

useDefaults()
</script>

<template>
  <v-data-table-server
    :headers="headers"
    :items="items?.content || []"
    :items-length="items?.totalElements || 0"
    v-model:page="page"
    v-model:items-per-page="noOfItemsPerPage"
    :loading="isFetchingItems"
    class="aesl-data-table"
    :search="search.text"
    :class="{
      'is-rounded': variant === 'rounded',
      'is-plain': variant === 'plain',
      'is-inner': variant === 'inner'
    }"
    @update:options="loadItems"
  >
    <template #top>
      <aesl-header
        class="aesl-data-table-header"
        :class="{ 'pa-5': variant === 'inner', 'pb-4': true }"
      >
        <template #title>
          <aesl-tabs
            v-if="switchOptions && switchOptions.length"
            :options="switchOptions"
            v-model:active-tab="activeTabOption"
          />
          <h2 v-else>{{ title }}</h2>
        </template>
        <template #controls>
          <aesl-table-column-search
            v-if="searchable"
            v-model="search"
            :headers="headers?.filter((header) => header.key !== '#action')"
          />
          <slot name="table-controls" />
        </template>
      </aesl-header>
    </template>
    <template v-for="header in headers" #[`item.${header.key}`]="{ item, column }">
      <!-- eslint-disable-next-line vue/valid-v-for -->
      <slot :name="`item.${header.key}`" :item="item" :column="column" />
      <!-- eslint-disable-next-line vue/valid-v-for -->
      <aesl-table-cell
        v-if="!$slots[`item.${header.key}`]"
        :context="column.headerProps?.context"
        :item="item"
        :value-key="column.key || ''"
      >
        <template #default="{ value }">
          <span class="text-subtitle-2 font-weight-medium">{{
            value === undefined ? '---' : value
          }}</span>
        </template>

        <template #actions="slotProps">
          <slot name="actions" v-bind="slotProps" />
        </template>
      </aesl-table-cell>
    </template>

    <template #bottom="{ pageCount }">
      <aesl-pagination
        v-model:page="page"
        v-model:items-per-page="noOfItemsPerPage"
        :page-count="pageCount"
        :page-options="paginationPageOptions"
        class="table-pagination"
      />
    </template>
  </v-data-table-server>
</template>
