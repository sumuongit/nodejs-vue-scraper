<script setup lang="ts">
import AeslDashboardSidebar from '@/components/sidebars/AeslDashboardSidebar.vue'
import AeslMainMenu from '@/components/menus/AeslMainMenu.vue'
import AeslMainAppbar from '@/components/appbars/AeslMainAppbar.vue'
import AeslMainContainer from '@/components/containers/AeslMainContainer.vue'
import { useMenu } from '@/composables/menu'
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import AnwarsLogoDark from '@/assets/images/anwars_dark.svg'

const { mainMenu, activeMenuItem, updateActiveMenuItem } = useMenu()

const rail = ref(false)
const collapsible = ref(false)

function updateSelectedMenuItemUrl(value: string[]) {
  updateActiveMenuItem(value)
}

const route = useRoute()
updateSelectedMenuItemUrl([route.path])
</script>
<template>
  <aesl-dashboard-sidebar
    color="secondary"
    width="300"
    :collapsible="collapsible"
    v-model:rail="rail"
  >
    <template #brand-logo="{ rail }">
      <router-link to="/" class="w-100" v-if="!rail">
        <v-img :src="AnwarsLogoDark" :height="80" />
      </router-link>
      <router-link to="/" class="w-100 pa-2" v-else>
        <v-img :src="AnwarsLogoDark" :height="60" />
      </router-link>
    </template>
    <aesl-main-menu
      :menu="mainMenu"
      @update:active-menu-item-url="updateSelectedMenuItemUrl"
      :rail="rail"
    />
  </aesl-dashboard-sidebar>
  <aesl-main-appbar :title="activeMenuItem?.name || 'Title'" />
  <aesl-main-container>
    <router-view />
  </aesl-main-container>
</template>
