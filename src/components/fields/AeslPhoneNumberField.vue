<script setup lang="ts">
import 'flag-icons/css/flag-icons.min.css';
import 'v-phone-input/dist/v-phone-input.css';
import { VPhoneInput } from 'v-phone-input';

const phone = defineModel()

const phoneProps = {
  label: 'Phone Number',
  countryIconMode: 'svg',
  countryLabel: '',
  defaultCountry: 'BD',
  clearable: true
}
</script>

<template>
  <v-phone-input v-model="phone" v-bind="phoneProps"/>
</template>
