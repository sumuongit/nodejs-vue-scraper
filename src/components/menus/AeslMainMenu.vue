<script setup lang="ts">
import AeslMenuDropdownItem from '@/components/menus/AeslMenuDropdownItem.vue'
import { useDefaults } from 'vuetify'
import { useIcons, type AeslIconModule } from '@/composables/icons'

export interface AeslMainMenuChildItem {
  id: number
  uri: string
  name: string
  moduleType: 'CHILD'
}
export interface AeslMainMenuParentItem {
  id: number
  uri?: string
  name: string
  moduleType: 'PARENT'
  children: Array<AeslMainMenuChildItem>
  icon: AeslIconModule
}
export type AeslMainMenu = Array<AeslMainMenuParentItem>

defineProps<{
  menu: AeslMainMenu
  rail?: boolean
}>()
defineEmits(['update:active-menu-item-url'])

// handle icons
const { getIcon } = useIcons()

useDefaults()
</script>
<template>
  <v-list @update:selected="$emit('update:active-menu-item-url', $event)" open-strategy="list">
    <template v-for="item in menu">
      <aesl-menu-dropdown-item
        v-if="item.children.length"
        :key="'drowdown ' + item.id"
        :prepend-icon="getIcon(item.icon)"
        :title="item.name"
        :value="item.id"
        :rail="rail"
      >
        <v-list-item
          v-for="subItem in item.children"
          :key="'child ' + subItem.id"
          :title="subItem.name"
          :to="subItem.uri"
          :value="subItem.uri"
          :exact="false"
        />
      </aesl-menu-dropdown-item>
      <v-list-item
        v-else
        :key="'standalone' + item.id"
        :title="rail ? undefined : item.name"
        :to="item.uri"
        :prepend-icon="getIcon(item.icon)"
        :value="item.uri"
        :active="$route.name === 'orgpod-dashboard' ? item.uri === '/' : $route.path === item.uri"
        class="mr-4 pl-2 pr-4 rounded-te-lg rounded-be-lg"
        :class="{ 'ml-4': rail, 'rounded-lg': rail }"
      />
    </template>
  </v-list>
</template>
