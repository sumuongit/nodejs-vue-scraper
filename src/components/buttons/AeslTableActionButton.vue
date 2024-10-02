<script setup lang="ts">
import { useIcons, type AeslIconModule } from '@/composables/icons'
import type { FunctionalComponent, SVGAttributes } from 'vue'

withDefaults(
  defineProps<{
    icon?: AeslIconModule | FunctionalComponent<SVGAttributes, {}, any, {}>
  }>(),
  { icon: 'mdi-information-variant' }
)

const { getIcon } = useIcons()
</script>
<template>
  <v-btn
    size="35"
    variant="tonal"
    :icon="typeof icon === 'string' ? getIcon(icon) : icon"
    :border="false"
    rounded="lg"
  />
</template>
