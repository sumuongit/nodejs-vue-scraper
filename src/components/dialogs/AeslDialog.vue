<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import { defaults as dialogDefaults } from '@/plugins/vuetify/dialogs'
import IconTimes from '~icons/aes-light-general/times'

const props = withDefaults(
  defineProps<{
    size?: 'tiny' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
    title: string
    disableClose?: boolean
    showFooter?: boolean
    onClose?: () => void
  }>(),
  {
    size: 'sm',
    disableClose: false,
    showFooter: true
  }
)

const { xs } = useDisplay();

const dialogWidth = computed(() => {
  if (xs.value) {
    // mobile devices;
    return undefined;
  } else {
    if (props.size === 'tiny') return '20%'
    else if (props.size === 'sm') return '30%'
    else if (props.size === 'md') return '40%'
    else if (props.size === 'lg') return '50%'
    else if (props.size === 'xl') return '70%'
    else return '80%'
  }
})

const dialog = defineModel({ required: false, default: false })
function closeDialog() {
  dialog.value = false
  props.onClose && props.onClose()
}

</script>

<template>
  <v-dialog :width="dialogWidth" v-model="dialog" :fullscreen="xs"
    :transition="xs ? 'dialog-bottom-transition' : undefined" scrollable>
    <template #activator="slotProps">
      <slot name="activator" v-bind="slotProps" />
    </template>
    <v-defaults-provider :defaults="dialogDefaults.AeslDialog.VDialog.VCard">
      <v-card :rounded="xs ? undefined : 'xl'">
        <v-card-title class="border-b-sm">
          <v-row align="center" class="pl-2">
            <v-col :cols="8" class="text-h6 text-md-h6 text-truncate font-weight-bold">
              {{ title }}
            </v-col>
            <v-col :cols="4" class="d-flex flex-row justify-end align-center ga-2">
              <slot name="header-controls" />
              <v-btn :icon="IconTimes" @click.stop="closeDialog" :disabled="disableClose" />
            </v-col>
          </v-row>
        </v-card-title>
        <v-card-text :class="{ 'no-footer': !showFooter }">
          <slot />
        </v-card-text>
        <v-card-actions v-if="showFooter" class="border-t-sm ">
          <v-container fluid>
            <slot name="footer-controls" v-bind="{ closeDialog }" />
          </v-container>
        </v-card-actions>
      </v-card>
    </v-defaults-provider>
  </v-dialog>
</template>
