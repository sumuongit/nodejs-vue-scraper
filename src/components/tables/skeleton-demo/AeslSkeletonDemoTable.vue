<script setup lang="ts">
import type { VDataTable } from 'vuetify/components'
import AeslTable from '../AeslTable.vue'

const headers: VDataTable['headers'] = [
  {
    title: 'Name',
    key: 'name',
    headerProps: {
      context: {
        type: 'link',
        to: (value: any) => {
          // return `/pods/${value.name.replace(' ', '-').toLowerCase()}`
          return '/weight-setup'
        }
      }
    }
  },
  {
    title: 'Node',
    key: 'node',
    sortable: false
  },
  {
    title: 'Age',
    key: 'age',
    align: 'center',
    sortable: false
  },
  {
    title: 'Restart',
    key: 'restart',
    align: 'center',
    sortable: false
  },
  {
    title: 'Status',
    key: 'status',
    align: 'center',
    sortable: false,
    headerProps: {
      context: {
        type: 'chip',
        color: (value: any) => {
          if (value.status === 'Ready') return 'success'
          if (value.status === 'Terminated') return 'error'
          else if (value.status === 'Pending') return 'warning'
          else return 'info'
        }
      }
    }
  }
]
const items: Record<string, any>[] = [
  {
    name: 'Pod 1',
    node: 'Node 1',
    age: '04H 23m',
    restart: 3,
    status: 'Pending'
  },
  {
    name: 'Pod 2',
    node: 'Node 2',
    age: '13H 23m',
    restart: 2,
    status: 'Ready'
  },
  {
    name: 'Pod 3',
    node: 'Node 3',
    age: '04H 12m',
    restart: 1,
    status: 'Terminated'
  },
  {
    name: 'Pod 4',
    node: 'Node 4',
    age: '02H 23m',
    restart: 0,
    status: 'Ready'
  }
]
</script>

<template>
  <aesl-table
    title="Client List"
    :headers="headers"
    :items="items"
    :searchable="true"
    variant="inner"
    :items-per-page="-1"
    :show-pagination="false"
  >
  </aesl-table>
</template>
