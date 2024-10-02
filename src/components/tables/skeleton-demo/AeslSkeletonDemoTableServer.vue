<script setup lang="ts">
import type { VDataTableServer } from 'vuetify/components'
import AeslTableServer, { type AeslTableServerFetchCtx } from '../AeslTableServer.vue'
const adminHeaders: VDataTableServer['headers'] = [
  {
    title: 'Name',
    key: 'fullName',
    sortable: false
  },
  {
    title: 'ID',
    key: 'employeeCode',
    sortable: false
  },
  {
    title: 'Type',
    key: 'employeeType',
    align: 'center',
    sortable: false
  },
  {
    title: 'Email',
    key: 'email',
    sortable: false
  }
]

const fetchCtx: AeslTableServerFetchCtx = {
  url: '/api/v1/employee/all',
  method: 'GET'
}
</script>
<template>
  <aesl-table-server
    title="Server Table"
    :headers="adminHeaders"
    :items-per-page="2"
    :fetch-ctx="fetchCtx"
    :searchable="true"
  >
    <template #table-controls>
      <v-btn>Create New User</v-btn>
    </template>
  </aesl-table-server>
</template>
