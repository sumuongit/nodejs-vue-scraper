<script setup lang="ts">
import { useIcons } from '@/composables/icons'
import { watch } from 'vue'
import { computed } from 'vue'
import type { VDataTableServer } from 'vuetify/components'

export interface SearchColumnCtx {
  column: string | undefined
  text: string
}
const props = withDefaults(
  defineProps<{
    headers: VDataTableServer['headers']
  }>(),
  {}
)

const columnOptions = computed(() =>
  props.headers?.map((item) => ({ title: item.title, value: item.key }))
)

const { getIcon } = useIcons()

const search = defineModel<SearchColumnCtx>({
  required: true,
  default: {
    text: ''
  }
})

watch(
  () => search.value.column,
  (n) => {
    if (n) {
      search.value.text = ''
    }
  }
)
</script>
<template>
  <div class="aesl-table-column-search">
    <v-select
      v-model="search.column"
      label="Filter"
      :items="columnOptions"
      variant="plain"
      :rounded="0"
      class="aesl-column"
      density="compact"
    />
    <v-text-field
      v-model="search.text"
      label="Search"
      :prepend-inner-icon="getIcon('aesl-search')"
      :clearable="true"
      variant="plain"
      rounded="0"
      class="aesl-search"
      density="compact"
      :disabled="!search.column"
    />
  </div>
</template>

<style lang="scss" scoped>
.aesl-table-column-search {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 400px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 4px;
  padding: 12px 20px;
  .aesl-column {
    width: 25%;
    margin-top: -5px;
  }
  .aesl-search {
    width: 75%;
    margin-top: -5px;
  }
}
</style>
