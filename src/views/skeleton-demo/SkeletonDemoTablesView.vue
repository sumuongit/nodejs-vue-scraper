<script setup lang="ts">
import AeslSkeletonDemoInfoTable from '../../components/tables/skeleton-demo/AeslSkeletonDemoInfoTable.vue'
import AeslSkeletonDemoTable from '../../components/tables/skeleton-demo/AeslSkeletonDemoTable.vue'
import AeslSkeletonDemoTableWithSwitcher from '../../components/tables/skeleton-demo/AeslSkeletonDemoTableWithSwitcher.vue'
import AeslSkeletonDemoTwoDTable from '@/components/tables/skeleton-demo/AeslSkeletonDemoTwoDTable.vue'
import AeslSkeletonDemoWeightTable from '@/components/tables/skeleton-demo/AeslSkeletonDemoWeightTable.vue'
import AeslSkeletonDemoTableServer from '@/components/tables/skeleton-demo/AeslSkeletonDemoTableServer.vue'
</script>
<template>
  <v-sheet class="d-flex flex-column pa-5 ga-5">
    <aesl-skeleton-demo-table-server />
  </v-sheet>
  <v-sheet class="d-flex flex-column pa-5 ga-5">
    <aesl-skeleton-demo-weight-table />
  </v-sheet>
  <v-sheet class="d-flex flex-column pa-5 ga-5">
    <aesl-skeleton-demo-two-d-table />
  </v-sheet>
  <aesl-skeleton-demo-info-table />

  <aesl-skeleton-demo-table-with-switcher :show-serial-numbers="true" :searchable="true" />

  <v-sheet class="d-flex flex-column pa-5 ga-5">
    <aesl-skeleton-demo-table />
    <aesl-skeleton-demo-table-with-switcher variant="plain" :items-per-page="5" />
  </v-sheet>
</template>
