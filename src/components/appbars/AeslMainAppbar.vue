<script setup lang="ts">
import { useDefaults } from 'vuetify'
import AeslUserDropdownMenu from '../menus/AeslUserDropdownMenu.vue'

defineProps<{ title: string }>()

useDefaults()
</script>

<template>
  <v-app-bar :title="title" order="2">
    <aesl-user-dropdown-menu />
  </v-app-bar>
</template>
