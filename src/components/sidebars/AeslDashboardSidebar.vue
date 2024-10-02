<script setup lang="ts">
import IconRight from '~icons/aes-light-arrows/angle-right'
import IconLeft from '~icons/aes-light-arrows/angle-left'

const rail = defineModel<boolean>('rail', { required: false, default: false })

withDefaults(
  defineProps<{
    color: string
    width: string
    collapsible?: boolean
  }>(),
  { collapsible: true }
)
</script>
<template>
  <v-navigation-drawer
    :border="false"
    :color="color"
    location="left"
    :width="width"
    :rail-width="90"
    v-model:rail="rail"
    permanent
  >
    <v-list-item
      class="mb-5 px-0 mx-0 sidebar-logo-border"
      :class="{ 'py-4': !rail, 'py-0': rail }"
      :active="false"
    >
      <slot name="brand-logo" :rail="rail" :rail-width="90"></slot>
      <template #append v-if="collapsible">
        <div class="icon-box position-absolute bg-transparent bottom-n4">
          <v-btn
            rounded="xs"
            density="compact"
            size="default"
            color="grey-darken-3"
            class="d-flex justify-start align-center pa-0 bg-grey-darken-2"
            @click.prevent="rail = !rail"
          >
            <v-icon
              v-if="rail"
              :icon="IconRight"
              class="left-icon"
              size="24"
              color="surface"
            ></v-icon>
            <v-icon v-else :icon="IconLeft" class="right-icon" size="24" color="surface"></v-icon>
          </v-btn>
        </div>
      </template>
    </v-list-item>
    <slot />
  </v-navigation-drawer>
</template>

<style scoped>
.icon-box {
  bottom: -20px;
  right: -75px;
}
.sidebar-logo-border {
  border-bottom: 3px solid #212b36;
}
</style>
