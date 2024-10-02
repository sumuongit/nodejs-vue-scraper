<script setup lang="ts">
import { computed } from 'vue'
import AeslTwoDTable, {
  type Aesl2DTablePrimaryHeaders,
  type Aesl2DTableSecondaryHeaders
} from './AeslTwoDTable.vue'
import IconExclamationCircle from '~icons/aes-light-sign-controls/exclamation-circle'

export type AeslWeightTableWeights = {
  name: string
  value: number
}[]

const props = withDefaults(
  defineProps<{
    title: string
    requiredTotal: number
    totalWeight?: number
  }>(),
  {}
)

const primaryHeaders: Aesl2DTablePrimaryHeaders = [
  {
    name: props.title || '',
    key: '#title'
  },
  { name: 'Weight%', key: '#weight', colWidth: '300px' }
]

const weights = defineModel<AeslWeightTableWeights>('weights', { required: true, default: [] })
const currentTotal = computed(() => {
  let sm = 0
  weights.value.forEach((weight) => {
    sm += weight.value || 0
  })
  return sm
})

const secondaryHeaders = computed<Aesl2DTableSecondaryHeaders>(() =>
  weights.value.map((w, i) => ({ name: w.name, key: String(i) }))
)
</script>

<template>
  <aesl-two-d-table
    :primary-headers="primaryHeaders"
    :secondary-headers="secondaryHeaders"
    :data="{}"
  >
    <template #primary-header="{ primaryHeader }">
      <div class="weight-setup-primary-header">
        <div class="d-flex flex-row align-center">
          <span> {{ primaryHeader.name }}</span>
          <span v-if="primaryHeader.key === '#title'"
            >(Weight {{ currentTotal }}/{{ requiredTotal }})</span
          >
          <v-tooltip
            text="Total weight miss-match!"
            v-if="primaryHeader.key === '#title' && currentTotal !== requiredTotal"
          >
            <template v-slot:activator="{ props }">
              <v-btn
                v-bind="props"
                variant="text"
                class="ml-2"
                :icon="IconExclamationCircle"
                :size="25"
                color="error"
              />
            </template>
          </v-tooltip>
        </div>
      </div>
    </template>
    <template #secondary-header="{ secondaryHeader }">
      <div class="weight-setup-criteria-header">
        {{ secondaryHeader.name }}
      </div>
    </template>
    <template v-for="weight in secondaryHeaders" :key="weight.key" #[`cell.${weight.key}.#weight`]>
      <v-text-field
        v-model.number="weights[weight.key as unknown as number].value"
        type="number"
        density="compact"
        class="weight-setup-input"
      />
    </template>
    <template #append-row v-if="totalWeight !== undefined">
      <td class="text-right font-weight-bold px-4">Total Weight</td>
      <td>
        <v-text-field
          type="number"
          density="compact"
          :value="totalWeight"
          :disabled="true"
          class="weight-setup-input font-weight-bold"
        />
      </td>
    </template>
  </aesl-two-d-table>
</template>

<style lang="scss" scoped>
.weight-setup-primary-header {
  padding-bottom: 10px;
  font-weight: 600;
  color: #293a58;
}
.weight-setup-criteria-header {
  background-color: #f9f9f9;
  padding: 8px 20px;
  border-radius: 4px;
  font-weight: 400;
}
.weight-setup-input {
  &.v-text-field {
    .v-input__control {
      .v-field {
        .v-field__field {
          input {
            padding-left: 20px !important;
          }
        }
      }
    }
  }
}
</style>
