<script setup lang="ts">
import type { VDataTable } from 'vuetify/components'
import AeslTable from '../AeslTable.vue'
import AeslPrimaryAddButton from '@/components/buttons/AeslPrimaryAddButton.vue'
import AeslTableActionButton from '@/components/buttons/AeslTableActionButton.vue'
import AeslConfirmationDialog, {
  type ConfirmDialogActionCtx
} from '@/components/dialogs/AeslConfirmationDialog.vue'
import AeslFormDialog, {
  type FormDialogSubmitActionCtx
} from '@/components/dialogs/AeslFormDialog.vue'
import AeslDialog from '@/components/dialogs/AeslDialog.vue'
import { ref } from 'vue'
import { computed } from 'vue'
import { useAeslToast } from '@/composables/toast'
import { required } from '@/plugins/validation-rules'

const podHeaders: VDataTable['headers'] = [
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
const adminHeaders: VDataTable['headers'] = [
  {
    title: 'Name',
    key: 'name',
    sortable: false
  },
  {
    title: 'Email',
    key: 'email',
    sortable: false
  },
  {
    title: 'Orgs Permission',
    key: 'permission',
    align: 'center',
    sortable: false
  },
  {
    title: 'Action',
    key: '#action',
    sortable: false,
    align: 'center',
    headerProps: {
      context: {
        type: 'action'
      }
    }
  }
]
const networkPolicyHeaders: VDataTable['headers'] = [
  {
    title: 'Source OrgPod',
    key: 'sourceOrgPod',
    sortable: false
  },
  {
    title: 'Source Pod',
    key: 'sourcePod',
    sortable: false
  },
  {
    title: 'Target Org Pod',
    key: 'targetOrgPod',
    sortable: false,
    align: 'center'
  },
  {
    title: 'Target Pod',
    key: 'targetPod',
    sortable: false,
    align: 'center'
  },
  {
    title: 'Target Port',
    key: 'targetPort',
    sortable: false,
    align: 'center'
  },
  {
    title: 'Actions',
    key: '#action',
    sortable: false,
    align: 'center',
    headerProps: {
      context: {
        type: 'action'
      }
    }
  }
]

const podItems: Record<string, any>[] = [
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

const adminItems: Record<string, any>[] = [
  {
    name: 'Md Rafez Hossain',
    email: 'rafez.hossain@anwargroup.net',
    permission: '02',
    id: 1
  },
  {
    name: 'Anim Sarkar',
    email: 'anim.sarkar@anwargroup.net',
    permission: '03',
    id: 2
  },
  {
    name: 'Jisan',
    email: 'jisan@anwargroup.net',
    permission: '02',
    id: 3
  },
  {
    name: 'Asim',
    email: 'asim@anwargroup.net',
    permission: '22',
    id: 4
  },
  {
    name: 'Sakib',
    email: 'sakib@anwargroup.net',
    permission: '02',
    id: 5
  },
  {
    name: 'Tanvir Ahmed',
    email: 'tanvir.ahmed@anwargroup.net',
    permission: '02',
    id: 6
  },
  {
    name: 'Sabbir',
    email: 'sabbir@anwargroup.net',
    permission: '11',
    id: 7
  },
  {
    name: 'Fardin Hossain',
    email: 'fardin@anwargroup.net',
    permission: '10',
    id: 8
  },
  {
    name: 'Joy',
    email: 'joy@anwargroup.net',
    permission: '06',
    id: 9
  },
  {
    name: 'Taskin Ahmed',
    email: 'taskin@anwargroup.net',
    permission: '02',
    id: 10
  }
]

const networkItems: Record<string, any>[] = [
  {
    sourceOrgPod: 'ACL',
    sourcePod: 'Frontend',
    targetOrgPod: 'ACSL',
    targetPod: 'Backend',
    targetPort: 34766,
    id: 1
  },
  {
    sourceOrgPod: 'ACL',
    sourcePod: 'Backend',
    targetOrgPod: 'AGL',
    targetPod: 'Frontend',
    targetPort: 34766,
    id: 2
  },
  {
    sourceOrgPod: 'ACL',
    sourcePod: 'Database',
    targetOrgPod: 'ASL',
    targetPod: 'Backend',
    id: 3
  },
  {
    sourceOrgPod: 'ACL',
    sourcePod: 'Frontend',
    targetOrgPod: 'AOPL',
    targetPod: 'Backend',
    id: 4
  },
  {
    sourceOrgPod: 'ACL',
    sourcePod: 'Database',
    targetOrgPod: 'ACPL',
    targetPod: 'Backend',
    targetPort: 34766,
    id: 5
  }
]

const activeTable = ref<string>('network')
const headers = computed(() => {
  if (activeTable.value === 'pod') return podHeaders
  else if (activeTable.value === 'network') return networkPolicyHeaders
  else return adminHeaders
})
const items = computed(() => {
  if (activeTable.value === 'pod') return podItems
  else if (activeTable.value === 'network') return networkItems
  else return adminItems
})

const { showInfo, showSuccess, showError } = useAeslToast()
function deleteItem(
  item: Record<string, any>,
  { updateConfirmationSpinner, closeDialog }: ConfirmDialogActionCtx
) {
  showInfo(`Deleting item ${item.sourceOrgPod}`)
  updateConfirmationSpinner(true)
  setTimeout(() => {
    updateConfirmationSpinner(false)
    closeDialog()
    showSuccess(`${item.sourceOrgPod} deleted!`)
  }, 3000)
}
function submitItem(
  item: Record<string, any>,
  { updateFormSubmitSpinner, closeDialog, formValidationCtx }: FormDialogSubmitActionCtx
) {
  if (formValidationCtx.isValid.value) {
    showInfo(`Updating item ${item.sourceOrgPod}`)
    updateFormSubmitSpinner(true)
    setTimeout(() => {
      updateFormSubmitSpinner(false)
      closeDialog()
      showSuccess(`${item.sourceOrgPod} updated`)
    }, 3000)
  } else {
    showError(formValidationCtx.errors.value?.[0] || 'Form is invalid')
  }
}
</script>

<template>
  <aesl-table
    title="Client List"
    :headers="headers"
    :items="items"
    :searchable="false"
    variant="rounded"
    :switch-options="[
      { title: 'Pods', value: 'pod' },
      { title: 'Network Policy', value: 'network' },
      { title: 'Cluster Admin', value: 'admin' }
    ]"
    v-model:activeTab="activeTable"
    :show-serial-numbers="false"
  >
    <template #table-controls>
      <aesl-primary-add-button title="Add new admin" />
    </template>

    <template #actions="{ item }">
      <aesl-form-dialog
        :title="`Edit ${item.sourceOrgPod}`"
        color="primary"
        :rows="3"
        :cols="2"
        @submit="submitItem(item, $event)"
      >
        <template #activator="{ props }">
          <aesl-table-action-button v-bind="props" color="secondary" icon="mdi-pencil-outline" />
        </template>
        <template #field-1-1>
          <v-text-field label="Source OrgPod" v-model="item.sourceOrgPod" :rules="[required]" />
        </template>
        <template #field-1-2>
          <v-text-field label="Source Pod" v-model="item.sourcePod" />
        </template>
        <template #field-2-1>
          <v-text-field label="Target OrgPod" v-model="item.targetOrgPod" :rules="[required]" />
        </template>
        <template #field-2-2>
          <v-text-field label="Target Pod" v-model="item.targetPod" />
        </template>
        <template #field-3-full>
          <v-text-field label="Target Port" v-model="item.targetPort" />
        </template>
      </aesl-form-dialog>
      <aesl-dialog title="Information" :show-footer="false" size="sm">
        <template #activator="{ props }">
          <aesl-table-action-button v-bind="props" color="info" icon="mdi-information-variant" />
        </template>
        {{ item }}
      </aesl-dialog>
      <aesl-confirmation-dialog
        :title="`Delete ${item.sourceOrgPod}`"
        :confirmation-message="`Do you want to delete network policy?`"
        action-btn-title="Delete"
        color="primary"
        @confirm="deleteItem(item, $event)"
        :confirm-info="[
          { title: 'Source OrgPod', value: item.sourceOrgPod },
          { title: 'Source Pod', value: item.sourcePod }
        ]"
      >
        <template #activator="{ props }">
          <aesl-table-action-button v-bind="props" color="error" icon="mdi-trash-can-outline" />
        </template>
      </aesl-confirmation-dialog>
    </template>
  </aesl-table>
</template>
