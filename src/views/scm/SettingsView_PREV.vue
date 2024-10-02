<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import { useIcons } from '@/composables/icons'
import IconPlus from '~icons/aes-light-general/plus'
import IconCalendar from '~icons/aes-light-date-time/calendar'

const dialog = ref(false)
const dialogDelete = ref(false)
const editedIndex = ref(-1)
const timerDialog = ref(false)

const { getIcon } = useIcons()

const defaultItem = {
  slNo: 0,
  websiteName: '',
  websiteLink: ''
}

const editedItem = ref({ ...defaultItem })
const resultItems = ref<Array<{ slNo: number; websiteName: string; websiteLink: string }>>([])
const searchQuery = ref('');
const toggleSelection = ref('website')
const timerValue = ref(30)

const headers = [
  { title: 'SL No.', key: 'slNo', sortable: false },
  { title: 'Website Name', key: 'websiteName' },
  { title: 'Website Link', key: 'websiteLink', sortable: false },
  { title: '', key: 'actions', sortable: false },
]

const filteredItems = computed(() => {
  return resultItems.value.filter(item =>
    item.websiteName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    item.websiteLink.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const formTitle = computed(() => (editedIndex.value === -1 ? 'Add Website' : 'Update Website'))

const initialize = () => {
  resultItems.value = [
    { slNo: 1, websiteName: 'Google', websiteLink: 'https://www.google.com' },
    { slNo: 2, websiteName: 'Facebook', websiteLink: 'https://www.facebook.com' },
    { slNo: 3, websiteName: 'Twitter', websiteLink: 'https://www.twitter.com' },
    { slNo: 4, websiteName: 'LinkedIn', websiteLink: 'https://www.linkedin.com' },
    { slNo: 5, websiteName: 'YouTube', websiteLink: 'https://www.youtube.com' },
    { slNo: 6, websiteName: 'Google', websiteLink: 'https://www.google.com' },
    { slNo: 7, websiteName: 'Facebook', websiteLink: 'https://www.facebook.com' },
    { slNo: 8, websiteName: 'Twitter', websiteLink: 'https://www.twitter.com' },
    { slNo: 9, websiteName: 'LinkedIn', websiteLink: 'https://www.linkedin.com' },
    { slNo: 10, websiteName: 'YouTube', websiteLink: 'https://www.youtube.com' },
    { slNo: 11, websiteName: 'Google', websiteLink: 'https://www.google.com' }
  ]
}

const closeTimerDialog = () => {
  timerDialog.value = false
}

const onSearchClear = () => { 
  searchQuery.value = ''  
}

const confirmTimer = () => {
  console.log('Timer set to', timerValue.value, 'seconds')
  timerDialog.value = false
}

const editItem = (item: any) => {
  editedIndex.value = resultItems.value.indexOf(item)
  editedItem.value = { ...item }
  dialog.value = true
}

const deleteItem = (item: any) => {
  editedIndex.value = resultItems.value.indexOf(item)
  editedItem.value = { ...item }
  dialogDelete.value = true
}

const deleteItemConfirm = () => {
  resultItems.value.splice(editedIndex.value, 1)
  closeDelete()
}

const close = () => {
  dialog.value = false
  nextTick(() => {
    editedItem.value = { ...defaultItem }
    editedIndex.value = -1
  })
}

const closeDelete = () => {
  dialogDelete.value = false
  nextTick(() => {
    editedItem.value = { ...defaultItem }
    editedIndex.value = -1
  })
}

const save = () => {
  if (editedIndex.value > -1) {
    Object.assign(resultItems.value[editedIndex.value], editedItem.value)
  } else {
    resultItems.value.push(editedItem.value)
  }
  close()
}

onMounted(() => {
  initialize()
})
</script>

<template>
  <v-data-table :headers="headers" :items="filteredItems" :sort-by="[{ key: 'websiteName', order: 'asc' }]">
    <template v-slot:top>
      <v-container class="pa-10">
        <v-row class="d-flex align-center justify-space-between">
          <v-col cols="12" md="6" class="d-flex align-start">
            <v-btn-toggle v-model="toggleSelection" class="mt-2">
              <v-btn value="website" color="primary">Website Registration</v-btn>
              <v-btn value="keyword" color="primary">Keyword Registration</v-btn>
            </v-btn-toggle>
          </v-col>

          <v-col cols="12" md="6" class="d-flex justify-end align-center">
            <v-dialog v-model="timerDialog" max-width="400px">
              <template v-slot:activator="{ props }">
                <v-btn class="mx-2 w-25" color="black" variant="outlined" rounded  :append-icon="IconCalendar" v-bind="props">Timer</v-btn>
              </template>

              <v-card class="d-flex flex-column align-center pa-10 ga-5">
                <v-card-title>
                  <span class="text-h5">Set Timer</span>
                </v-card-title>
                <v-card-text class="w-100">
                  <v-container class="pa-0">
                    <v-row>
                      <v-col cols="12">
                        <v-text-field v-model="timerValue" type="number" label="Seconds" min="1"
                          class="w-100"></v-text-field>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-card-text>
                <v-card-actions class="d-flex w-100">
                  <v-col cols="6">
                    <v-btn class="w-100" color="black" variant="outlined" @click="closeTimerDialog">Cancel</v-btn>
                  </v-col>
                  <v-col cols="6">
                    <v-btn class="w-100" color="primary" variant="flat" @click="confirmTimer">OK</v-btn>
                  </v-col>
                </v-card-actions>
              </v-card>
            </v-dialog>

            <v-text-field v-model="searchQuery" density="compact" label="Search"
              :prepend-inner-icon="getIcon('aesl-search')" :clearable="true" @click:clear="onSearchClear" variant="outlined" hide-details single-line
              class="w-33 mx-2" />

            <v-dialog v-model="dialog" max-width="500px">
              <template v-slot:activator="{ props }">
                <v-btn class="w-33 mx-2" color="primary" v-bind="props" :prepend-icon="IconPlus">Add Website</v-btn>
              </template>

              <v-card class="d-flex flex-column align-center pa-10 ga-5">
                <v-card-title>
                  <span class="text-h5">{{ formTitle }}</span>
                </v-card-title>
                <v-card-text class="w-100">
                  <v-container class="pa-0">
                    <v-row>
                      <v-col cols="12">
                        <v-text-field v-model="editedItem.slNo" label="SL No." class="w-100"></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field v-model="editedItem.websiteName" label="Website Name"
                          class="w-100"></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field v-model="editedItem.websiteLink" label="Website Link"
                          class="w-100"></v-text-field>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-card-text>
                <v-card-actions class="d-flex w-100">
                  <v-col cols="6">
                    <v-btn class="w-100" color="black" variant="outlined" @click="close">Cancel</v-btn>
                  </v-col>
                  <v-col cols="6">
                    <v-btn class="w-100" color="primary" variant="flat" @click="save">Submit</v-btn>
                  </v-col>
                </v-card-actions>
              </v-card>
            </v-dialog>
          </v-col>
        </v-row>
      </v-container>

      <v-dialog v-model="dialogDelete" max-width="600px">
        <v-card class="d-flex flex-column align-center pa-10 ga-10">
          <v-card-title class="text-h5">Are you sure you want to delete this item?</v-card-title>
          <v-card-actions class="d-flex w-100">
            <v-col cols="6">
              <v-btn class="w-100" color="black" variant="outlined" @click="closeDelete">Cancel</v-btn>
            </v-col>
            <v-col cols="6">
              <v-btn class="w-100" color="primary" variant="flat" @click="deleteItemConfirm">Delete</v-btn>
            </v-col>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>

    <template v-slot:item.actions="{ item }">
      <v-icon :icon="getIcon('mdi-pencil')" class="me-2" size="small" @click="editItem(item)"></v-icon>
      <v-icon :icon="getIcon('mdi-trash-can-outline')" size="small" @click="deleteItem(item)"></v-icon>
    </template>

    <template v-slot:no-data>
      No data available
    </template>
  </v-data-table>
</template>

<style scoped></style>
