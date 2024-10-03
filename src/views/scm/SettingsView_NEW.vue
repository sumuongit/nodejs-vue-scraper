<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useIcons } from '@/composables/icons'
import IconPlus from '~icons/aes-light-general/plus'
import IconCalendar from '~icons/aes-light-date-time/calendar'

const BASE_URL = 'http://172.17.17.109/mediabe'
const token = localStorage.getItem('token')

const dialog = ref(false)
const dialogDelete = ref(false)
const editedIndex = ref(-1)
const timerDialog = ref(false)

const { getIcon } = useIcons()

const defaultItem = {
  id: 0,
  siteName: '',
  siteUrl: '',
  keywordName: ''
}

const editedItem = ref({ ...defaultItem })
const websiteItems = ref<Array<{ id: number; siteName: string; siteUrl: string }>>([])
const keywordItems = ref<Array<{ id: number; keywordName: string }>>([])
const searchQuery = ref('')
const toggleSelection = ref('website')
//const timerValue = ref(30)
const timerValue = ref<number | null>(null)

const page = ref(1)
const size = ref(-1)
const totalItems = ref(0)
const selectedFile = ref<File | null>(null)

const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    selectedFile.value = file

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${BASE_URL}/api/v1/media-link/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to upload file')
      }

      const result = await response.json()
      console.log('File uploaded successfully:', result)
    } catch (error) {
      console.error('Error uploading file:', error)
    }
  }
}

const websiteHeaders = [
  { title: 'SL No.', key: 'id', sortable: false },
  { title: 'Website Name', key: 'siteName' },
  { title: 'Website Link', key: 'siteUrl', sortable: false },
  { title: '', key: 'actions', sortable: false }
]

const keywordHeaders = [
  { title: 'SL No.', key: 'id', sortable: false },
  { title: 'Keyword', key: 'keywordName' },
  { title: '', key: 'actions', sortable: false }
]

const headers = computed(() => toggleSelection.value === 'website' ? websiteHeaders : keywordHeaders)

// const filteredItems = computed(() => {
//   const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value;
//   return searchQuery.value
//     ? items.filter(item =>
//       toggleSelection.value === 'website'
//         ? (item.siteName.toLowerCase().includes(searchQuery.value.toLowerCase()) || item.siteUrl.toLowerCase().includes(searchQuery.value.toLowerCase()))
//         : item.keywordName.toLowerCase().includes(searchQuery.value.toLowerCase())
//     )
//     : items;
// });

const filteredItems = computed(() => {
  const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value
  return items.filter(item =>
  (toggleSelection.value === 'website'
    ? (item.siteName?.toLowerCase().includes(searchQuery.value.toLowerCase()) || item.siteUrl?.toLowerCase().includes(searchQuery.value.toLowerCase()))
    : item.keywordName?.toLowerCase().includes(searchQuery.value.toLowerCase()))
  )
})

const formTitle = computed(() => editedIndex.value === -1
  ? toggleSelection.value === 'website' ? 'Add Website' : 'Add Keyword'
  : toggleSelection.value === 'website' ? 'Update Website' : 'Update Keyword'
)

const fetchItems = async (url: string) => {
  const headers = new Headers({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  });

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error('Failed to fetch data from API');
    }

    const data = await response.json();
    totalItems.value = data.totalElements;
    console.log("total items " + totalItems.value )
    return data.content;
  } catch (error) {
    console.error('Error fetching data:', error);
    return [];
  }
}

const initialize = async () => {
  //size.value = size.value === -1 ? 10000000 : size.value;
  if (toggleSelection.value === 'website') {
    const url = `${BASE_URL}/api/v1/media-link/fetchAll?page=${page.value - 1}&size=10000000`;
    websiteItems.value = await fetchItems(url);
  } else {   
    const url = `${BASE_URL}/api/v1/keyword/fetchAll?page=${page.value - 1}&size=10000000`;
    keywordItems.value = await fetchItems(url);
  }
}

const closeTimerDialog = () => {
  timerDialog.value = false
}

const onSearchClear = () => {
  searchQuery.value = ''
}

const confirmTimer = async () => {
  try {
    const apiUrl = `${BASE_URL}/api/v1/periodic-timer/update?id=1`

    const response = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        'timerVal': timerValue.value
      })
    })

    if (response.ok) {
      const data = await response.json()
      console.log('Timer data fetched:', data)

      timerValue.value = data.timerValue || timerValue.value

      console.log('Timer set to', timerValue.value, 'minutes')
    } else {
      console.error('Failed to fetch timer:', await response.text())
    }
  } catch (error) {
    console.error('Error while fetching the timer data:', error)
  }

  timerDialog.value = false
}

const editItem = (item: any) => {
  const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value
  editedIndex.value = items.indexOf(item)
  editedItem.value = { ...item }
  dialog.value = true
}

const deleteItem = (item: any) => {
  const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value
  editedIndex.value = items.indexOf(item)
  editedItem.value = { ...item }
  dialogDelete.value = true
}

const deleteItemConfirm = async () => {
  const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value
  const item = items[editedIndex.value]

  try {
    const apiUrl =
      toggleSelection.value === 'website'
        ? `${BASE_URL}/api/v1/media-link/delete?id=${item.id}`
        : `${BASE_URL}/api/v1/keyword/delete?id=${item.id}`

    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    })

    if (response.ok) {
      items.splice(editedIndex.value, 1)
      closeDelete()
    } else {
      console.error('Failed to delete item:', await response.text())
    }
  } catch (error) {
    console.error('Error while deleting the item:', error)
  }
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

const save = async () => {
  const items = toggleSelection.value === 'website' ? websiteItems.value : keywordItems.value;

  const headers = new Headers({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  });

  try {
    if (editedIndex.value > -1) {
      const itemId = editedItem.value.id;
      const url = toggleSelection.value === 'website' ? `${BASE_URL}/api/v1/media-link/update?id=${itemId}` : `${BASE_URL}/api/v1/keyword/update?id=${itemId}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify(editedItem.value),
      });

      if (!response.ok) {
        throw new Error('Failed to update item');
      }

      Object.assign(items[editedIndex.value], editedItem.value);
    } else {
      const url = toggleSelection.value === 'website' ? `${BASE_URL}/api/v1/media-link/create` : `${BASE_URL}/api/v1/keyword/create`;
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(editedItem.value),
      });

      if (!response.ok) {
        throw new Error('Failed to create item');
      }

      const newItem = await response.json();
      items.push(newItem);
    }
  } catch (error) {
    console.error('Error saving item:', error);
  } finally {
    close();
  }
};

const fetchTimerValue = async () => {
  try {
    const apiUrl = `${BASE_URL}/api/v1/periodic-timer/fetch?id=1`
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    })

    if (response.ok) {
      const data = await response.json()
      return data.timerVal
    } else {
      console.error('Failed to fetch timer:', await response.text())
      return null
    }
  } catch (error) {
    console.error('Error fetching timer data:', error)
    return null
  }
}

const getTimer = computed(async () => {
  const value = await fetchTimerValue()
  timerValue.value = value || 0
  return timerValue.value
})

watch(toggleSelection, () => {
  page.value = 1;
  initialize();
})

watch([page, size], () => {
  initialize();
})

onMounted(async () => {
  await getTimer.value
  initialize()
})
</script>

<template>
  <v-data-table-server
    :headers="headers"
    :items="filteredItems"
    :page="page"
    :items-per-page="size"
    :items-length="totalItems"
  > 
    <template v-slot:top>
      <v-container class="pa-10">
        <v-row class="d-flex align-center justify-space-between">
          <v-col cols="12" md="4" class="d-flex align-start">
            <v-btn-toggle v-model="toggleSelection" class="mt-2">
              <v-btn value="website" color="primary">Website Registration</v-btn>
              <v-btn value="keyword" color="primary">Keyword Registration</v-btn>
            </v-btn-toggle>
          </v-col>
     
          <v-col v-if="toggleSelection === 'website'" cols="12" md="2" class="d-flex justify-end align-center">
            <v-file-input
              label="Upload CSV"
              accept=".csv"
              @change="handleFileUpload"
              prepend-icon="mdi-upload"
              outlined
              dense
            />
          </v-col>

          <v-col cols="12" md="6" class="d-flex justify-end align-center">
            <label v-if="toggleSelection === 'website' && timerValue !== null">Current Timer Value: {{ timerValue }} M</label>
            <v-dialog v-model="timerDialog" max-width="400px" v-if="toggleSelection === 'website'">
              <template v-slot:activator="{ props }">
                <v-btn class="mx-2 w-25" color="black" variant="outlined" rounded :append-icon="IconCalendar"
                  v-bind="props">Timer</v-btn>
              </template>

              <v-card class="d-flex flex-column align-center pa-10 ga-5">
                <v-card-title>
                  <span class="text-h5">Set Timer</span>
                </v-card-title>
                <v-card-text class="w-100">
                  <v-container class="pa-0">
                    <v-row>
                      <v-col cols="12">
                        <v-text-field v-model="timerValue" type="number" label="Minutes" min="1"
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

            <v-text-field v-model="searchQuery" density="comfortable" label="Search"
              :prepend-inner-icon="getIcon('aesl-search')" :clearable="true" @click:clear="onSearchClear"
              variant="outlined" hide-details single-line class="w-33 mx-2" />

            <v-dialog v-model="dialog" max-width="500px">
              <template v-slot:activator="{ props }">
                <v-btn class="w-33 mx-2" color="primary" v-bind="props" :prepend-icon="IconPlus">{{ toggleSelection ===
                  'website' ? 'Add Website' : 'Add Keyword' }}</v-btn>
              </template>

              <v-card class="d-flex flex-column align-center pa-10 ga-5">
                <v-card-title>
                  <span class="text-h5">{{ formTitle }}</span>
                </v-card-title>
                <v-card-text class="w-100">
                  <v-container class="pa-0">
                    <v-row>
                      <!-- <v-col cols="12">
                        <v-text-field v-model="editedItem.id" label="SL No." class="w-100"></v-text-field>
                      </v-col> -->
                      <v-col cols="12" v-if="toggleSelection === 'website'">
                        <v-text-field v-model="editedItem.siteName" label="Website Name" class="w-100"></v-text-field>
                      </v-col>
                      <v-col cols="12" v-if="toggleSelection === 'website'">
                        <v-text-field v-model="editedItem.siteUrl" label="Website Link" class="w-100"></v-text-field>
                      </v-col>
                      <v-col cols="12" v-if="toggleSelection === 'keyword'">
                        <v-text-field v-model="editedItem.keywordName" label="Keyword" class="w-100"></v-text-field>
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

    <template v-slot:item.id="{ index }">
    {{ (page - 1) * size + index + 1 }}
  </template>

    <template v-slot:item.siteUrl="{ item }" v-if="toggleSelection === 'website'">
      <a :href="item.siteUrl" target="_blank" class="text-decoration-none text-blue">
        {{ item.siteUrl }}
      </a>
    </template>

    <template v-slot:item.actions="{ item }">
      <v-icon :icon="getIcon('mdi-pencil')" class="me-2" size="small" @click="editItem(item)"></v-icon>
      <v-icon :icon="getIcon('mdi-trash-can-outline')" size="small" @click="deleteItem(item)"></v-icon>
    </template>
  </v-data-table-server>  
</template>