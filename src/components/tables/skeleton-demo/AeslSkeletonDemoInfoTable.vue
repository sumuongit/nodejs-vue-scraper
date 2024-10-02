<script setup lang="ts">
import AeslInfoTable from '../AeslInfoTable.vue'
import IconUserViewfinder from '~icons/aes-light-users-people/user-viewfinder'

const headers = [
  {
    name: 'Name',
    key: 'name'
  },
  {
    name: 'Phone Number',
    key: 'phoneNumber'
  },
  {
    name: 'Email',
    key: 'email'
  },
  {
    name: 'Preset Address',
    key: 'preAddress'
  },
  {
    name: 'Permanent Address',
    key: 'perAddress'
  }
]

const info = {
  name: 'Anim Instiaque',
  phoneNumber: 8801978085756,
  email: 'rafez.hossain@anwargroup.net',
  preAddress: '14th Floor, Baitul Hossain Building, 27 Dilkusha, Dhaka 1000',
  perAddress: '4B, House 99, Road 5, Sector 101, Uttara, Dhaka'
}
</script>

<template>
  <aesl-info-table :headers="headers" :info="info" :cols="2" />
</template>
