<script setup lang="ts">
import AeslInfoCards from '../AeslInfoCards.vue'
import AeslConfirmationDialog from '@/components/dialogs/AeslConfirmationDialog.vue'
import IconShieldPlus from '~icons/aes-light-security/shield-plus'
import IconPlus from '~icons/aes-light-general/plus'
import IconRotate from '~icons/aes-light-arrows/rotate'
import IconTrash from '~icons/aes-light-general/trash'
import IconCloudPlus from '~icons/aes-light-devices-hardware/ram'

const headers = [
  {
    name: 'IP',
    key: 'ip',
    icon: IconCloudPlus
  },
  {
    name: 'Storage',
    key: 'storage',
    icon: IconCloudPlus
  },
  {
    name: 'RAM',
    key: 'ram'
  },
  {
    name: 'CPU',
    key: 'cpu'
  }
]
const items = [
  {
    name: 'Nodes Name 1',
    id: 1,
    info: {
      ip: '172.77.64.403',
      storage: '128 GB',
      ram: '28 GB',
      cpu: '2 vCPU'
    }
  },
  {
    name: 'Nodes Name 2',
    id: 2,
    info: {
      ip: '172.44.64.453',
      storage: '256 GB',
      ram: '32 GB',
      cpu: '2 vCPU'
    }
  },
  {
    name: 'Nodes Name 3',
    id: 3,
    info: {
      ip: '198.77.64.403',
      storage: '512 GB',
      ram: '64 GB',
      cpu: '1 vCPU'
    }
  },
  {
    name: 'Nodes Name 4',
    id: 4,
    info: {
      ip: '172.77.64.200',
      storage: '1 GB',
      ram: '32 GB',
      cpu: '2 vCPU'
    }
  },
  {
    name: 'Nodes Name 5',
    id: 5,
    info: {
      ip: '172.22.64.403',
      storage: '1 TB',
      ram: '2 GB',
      cpu: '1 vCPU'
    }
  },
  {
    name: 'Nodes Name 6',
    id: 6,
    info: {
      ip: '172.77.78.403',
      storage: '800 GB',
      ram: '40 GB',
      cpu: '2 vCPU'
    }
  }
  // {
  //   name: 'Nodes Name 7',
  //   id: 7,
  //   info: {
  //     ip: '172.100.168.403',
  //     storage: '456 GB',
  //     ram: '4 GB',
  //     cpu: '3 vCPU'
  //   }
  // },
  // {
  //   name: 'Nodes Name 8',
  //   id: 8,
  //   info: {
  //     ip: '123.77.64.132',
  //     storage: '12 GB',
  //     ram: '16 GB',
  //     cpu: '1 vCPU'

  //   }
  // }
]
</script>
<template>
  <aesl-info-cards title="Nodes List" :headers="headers" :items="items">
    <template #controls>
      <v-btn :prepend-icon="IconPlus">Deploy</v-btn>
    </template>
    <template #card-controls="{ item }">
      <v-btn :icon="IconShieldPlus" color="success" variant="text" />
      <v-btn :icon="IconRotate" color="secondary" variant="text" />
      <aesl-confirmation-dialog
        title="Delete Node"
        confirmation-message="Do you want to delete this node?"
        :confirm-info="[{ title: 'Name', value: item.name }]"
        color="error"
        action-btn-title="Delete"
      >
        <template #activator="{ props }">
          <v-btn v-bind="props" :icon="IconTrash" color="error" variant="text" />
        </template>
      </aesl-confirmation-dialog>
    </template>
  </aesl-info-cards>
</template>
