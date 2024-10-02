<script setup lang="ts" generic="T">
import IconAngleRight from '~icons/aes-light-arrows/angle-right'
import IconTrash from '~icons/aes-light-general/trash'
import IconPlus from '~icons/aes-light-general/plus'
defineProps<{
  items: Array<T>
  itemTitle?: string
  addBtnTitle?: string
}>()
defineEmits(['add-new', 'delete'])
</script>
<template>
  <div class="py-5">
    <div
      class="d-flex flex-column"
      v-for="(item, idx) in items"
      :key="new Date().getTime().toString() + idx"
    >
      <div class="d-flex flex-row ga-3 align-center mt-2">
        <h4 class="d-flex flex-row align-center">
          <v-icon :icon="IconAngleRight" />
          <span> {{ itemTitle || 'Item' }} {{ idx + 1 }} </span>
        </h4>
        <v-defaults-provider
          :defaults="{
            VBtn: {
              density: 'compact',
              variant: 'plain',
              size: 24
            }
          }"
        >
          <slot name="item-controls" :index="idx" :item="item" />
          <v-btn :icon="IconTrash" color="error" @click.prevent="$emit('delete', { idx, item })" />
        </v-defaults-provider>
      </div>
      <slot :index="idx" :item="item" />
    </div>
    <div
      class="d-flex flex-row align-center mt-5"
      :class="{ 'justify-center': !items.length, 'justify-end': items.length }"
    >
      <v-btn
        variant="tonal"
        density="compact"
        color="success"
        :prepend-icon="IconPlus"
        @click.prevent="$emit('add-new')"
        >{{ addBtnTitle || 'Add' }}</v-btn
      >
    </div>
  </div>
</template>
