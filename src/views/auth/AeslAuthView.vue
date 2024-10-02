<script setup lang="ts">
import AeslAppbar from '@/components/appbars/AeslAppbar.vue'
import AeslFooter from '@/components/footers/AeslFooter.vue'
import AnwarsLogo from '@/assets/images/anwars_light.svg'
</script>
<template>
  <aesl-appbar />
  <v-main class="d-flex align-center justify-center">
    <v-sheet :width="500" class="flex-column pa-10 ga-10">
      <div>
        <v-img height="93" width="143" :src="AnwarsLogo" />
      </div>
      <router-view />
    </v-sheet>
  </v-main>
  <aesl-footer />
</template>
