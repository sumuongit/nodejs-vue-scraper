<script setup lang="ts">
import AeslHeader from '@/components/headers/AeslHeader.vue'
import AeslPagination from '../pagination/AeslPagination.vue'
import AeslInfoCard from './AeslInfoCard.vue'
import { ref, type SVGAttributes } from 'vue'
import { useDisplay } from 'vuetify'
import { onMounted } from 'vue'
import type { FunctionalComponent } from 'vue'
import type { VRow } from 'vuetify/components'
export interface AeslInfoCardHeader {
  name: string
  key: string
  icon?: FunctionalComponent<SVGAttributes, {}, any, {}>
}
export interface AeslInfoCardHeaders extends Array<AeslInfoCardHeader> {}
export type AeslInfoCardItems = Array<{
  name: string
  id: number | string
  info: Record<string, any>
  color?: string
  variant?: string
}>
withDefaults(
  defineProps<{
    title: string
    headers: AeslInfoCardHeaders
    items: AeslInfoCardItems
    loading?: boolean
    ignoreEmptyRow?: boolean
    justify?: VRow['justify']
  }>(),
  { loading: false, justify: 'start' }
)

const page = ref<number>(1)
const { md, mdAndUp, sm, smAndUp, xl, xlAndUp } = useDisplay()
const itemsPerPage = ref<number>(4)
function updateItemsPerPageBasedOnScreen() {
  // initialize items per page based on screen size
  if (xl.value || xlAndUp.value) {
    itemsPerPage.value = 4
  } else if (md.value || mdAndUp.value) {
    itemsPerPage.value = 3
  } else if (sm.value || smAndUp.value) {
    itemsPerPage.value = 2
  } else itemsPerPage.value = 1
}
const pageOptions = ref<number[]>([4, 8, 12])
function updatePageOptionsBasedOnInitialItemsPerPage() {
  pageOptions.value = [1, 2, 3].map((i) => i * itemsPerPage.value)
}
onMounted(() => {
  updateItemsPerPageBasedOnScreen()
  updatePageOptionsBasedOnInitialItemsPerPage()
})
</script>
<template>
  <v-data-iterator
    :items="items"
    v-model:items-per-page="itemsPerPage"
    v-model:page="page"
    class="aesl-info-cards"
  >
    <template #header>
      <aesl-header class="aesl-info-card-header">
        <template #title>
          <h2>{{ title }}</h2>
        </template>
        <template #controls>
          <v-defaults-provider :defaults="{ VBtn: { rounded: 'lg' } }">
            <slot name="controls" />
          </v-defaults-provider>
        </template>
      </aesl-header>
    </template>
    <template #no-data>
      <v-progress-linear v-if="loading" indeterminate color="secondary"></v-progress-linear>
      <v-container fluid>
        <v-row :justify="justify" align="center">
          <v-col cols="12" class="text-center">
            {{ loading ? 'Loading...' : 'No data available' }}
          </v-col>
        </v-row>
      </v-container>
    </template>
    <template #default="{ items }">
      <v-container fluid class="px-5">
        <v-row align="stretch" justify="start">
          <v-col v-for="item in items" :key="item.raw.id" cols="12" lg="4" md="4" sm="6" xl="3">
            <aesl-info-card
              :title="item.raw.name"
              :headers="headers"
              :value="item.raw.info"
              :loading="loading"
              :disabled="loading"
              :ignore-empty-row="ignoreEmptyRow"
              :color="item.raw.color"
              :variant="item.raw.variant"
              class="h-100"
            >
              <template #card-controls="{ item: internalItem }">
                <slot name="card-controls" :internal-item="internalItem" :item="item.raw" />
              </template>
            </aesl-info-card>
          </v-col>
        </v-row>
      </v-container>
    </template>
    <template #footer="{ pageCount }">
      <aesl-pagination
        v-model:page="page"
        v-model:items-per-page="itemsPerPage"
        :page-count="pageCount"
        :page-options="pageOptions"
      />
    </template>
  </v-data-iterator>
</template>

<style lang="scss" scoped>
.aesl-info-cards {
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 16px;

  .aesl-info-card-header {
    padding: 10px 20px;
    border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
    h2 {
      font-size: 20px;
      font-weight: 700;
    }
  }
}
</style>
