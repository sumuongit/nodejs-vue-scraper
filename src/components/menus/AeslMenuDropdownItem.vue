<script setup lang="ts">
import { useDefaults } from 'vuetify'
import AeslDropdownSubMenu from './AeslDropdownSubMenu.vue'

defineProps<{ rail?: boolean }>()

useDefaults()
</script>
<template>
  <v-list-group value="navigation1">
    <template #activator="{ props }">
      <v-list-item
        v-bind="props"
        class="mr-4 pl-2 pr-4 rounded-te-lg rounded-be-lg"
        :class="{ 'ml-4': rail, 'rounded-lg': rail }"
      />
    </template>
    <aesl-dropdown-sub-menu v-if="!rail">
      <slot />
    </aesl-dropdown-sub-menu>
  </v-list-group>
</template>
