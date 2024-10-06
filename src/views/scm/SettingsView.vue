<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue'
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
const timerValue = ref<number | null>(null)

const itemsPerPage = ref(10)
const currentPage = ref(1)
const totalItems = ref(0)

const loading = ref(true);

const selectedFile = ref<File | null>(null)

const snackbar = ref(false);
const snackbarMessage = ref('');
const snackbarColor = ref('');

const handleCrudSuccess = () => {
  loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });
};

const isFormValid = computed(() => {
  return toggleSelection.value === 'website'
    ? editedItem.value.siteName.trim() !== '' && editedItem.value.siteUrl.trim() !== ''
    : editedItem.value.keywordName.trim() !== '';
});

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
      snackbarMessage.value = 'CSV file has been uploaded successfully!';
      snackbarColor.value = 'success';
      snackbar.value = true;
      handleCrudSuccess()
    } catch (error) {
      console.error('Error uploading file:', error)
      snackbarMessage.value = 'Error while uploading CSV file!';
      snackbarColor.value = 'error';
      snackbar.value = true;
    }
  }
}

// Headers for website and keyword tables
const websiteHeaders = [
  { title: 'SL No.', key: 'id', sortable: false, width: '10%' },
  { title: 'Website Name', key: 'siteName', sortable: false, width: '20%' },
  { title: 'Website Link', key: 'siteUrl', sortable: false, width: '60%' },
  { title: '', key: 'actions', sortable: false, width: '10%' }
]

const keywordHeaders = [
  { title: 'SL No.', key: 'id', sortable: false, width: '45%' },
  { title: 'Keyword', key: 'keywordName', sortable: false, width: '45%' },
  { title: '', key: 'actions', sortable: false, width: '10%' }
]

const headers = computed(() => toggleSelection.value === 'website' ? websiteHeaders : keywordHeaders)

const serverItems = computed(() => {
  return toggleSelection.value === 'website'
    ? websiteItems.value.filter(item =>
      item.siteName?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.siteUrl?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
    : keywordItems.value.filter(item =>
      item.keywordName?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

// const serverItems = computed(() => {
//   const items = toggleSelection.value === 'website' ? websiteItems.value.filter : keywordItems.value
//   return items.filter(item =>
//     toggleSelection.value === 'website'
//       ? (item.siteName?.toLowerCase().includes(searchQuery.value.toLowerCase()) || item.siteUrl?.toLowerCase().includes(searchQuery.value.toLowerCase()))
//       : item.keywordName?.toLowerCase().includes(searchQuery.value.toLowerCase())
//   )
// })

const formTitle = computed(() => editedIndex.value === -1
  ? toggleSelection.value === 'website' ? 'Add Website' : 'Add Keyword'
  : toggleSelection.value === 'website' ? 'Update Website' : 'Update Keyword'
)

const fetchItems = async ({
  page,
  itemsPerPage,
  sortBy,
}: {
  page: number;
  itemsPerPage: number;
  sortBy: Array<{ key: string; order: string }>;
}) => {
  itemsPerPage = itemsPerPage === -1 ? 10000000 : itemsPerPage;

  const apiUrl = toggleSelection.value === 'website'
    ? `${BASE_URL}/api/v1/media-link/fetchAll?page=${page - 1}&size=${itemsPerPage}`
    : `${BASE_URL}/api/v1/keyword/fetchAll?page=${page - 1}&size=${itemsPerPage}`

  const headers = new Headers({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  })

  try {
    const response = await fetch(apiUrl, { headers })
    if (!response.ok) {
      throw new Error('Failed to fetch data from API')
    }
    const data = await response.json()
    totalItems.value = data.totalElements

    return {
      items: data.content,
      total: data.totalElements,
    };
  } catch (error) {
    console.error('Error fetching data:', error)

    return { items: [], total: 0 };
  }
}

const loadItems = ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
  loading.value = true;
  currentPage.value = page;

  fetchItems({ page, itemsPerPage }).then(({ items, total }) => {
    if (toggleSelection.value === 'website') {
      websiteItems.value = items;
    } else {
      keywordItems.value = items;
    }
    totalItems.value = total;
    loading.value = false;
  }).catch(() => {
    loading.value = false;
  }).catch(() => {
    loading.value = false;
  });
};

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
      snackbarMessage.value = 'Timer has been set successfully!';
      snackbarColor.value = 'success';
      snackbar.value = true;
      handleCrudSuccess();
    } else {
      console.error('Failed to fetch timer:', await response.text())
      snackbarMessage.value = 'Error while setting timer!';
      snackbarColor.value = 'error';
      snackbar.value = true;
    }
  } catch (error) {
    console.error('Error while fetching the timer data:', error)
    snackbarMessage.value = 'Error while setting timer!';
    snackbarColor.value = 'error';
    snackbar.value = true;
  }

  timerDialog.value = false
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
    snackbarMessage.value = 'Error while saving an item!';
    snackbarColor.value = 'error';
    snackbar.value = true;
  } finally {
    snackbarMessage.value = 'Item has been saved successfully!';
    snackbarColor.value = 'success';
    snackbar.value = true;
    handleCrudSuccess();
    close();
  }
};

const editItem = (item: any) => {
  editedItem.value = { ...item }
  editedIndex.value = item.id
  dialog.value = true
}

const deleteItem = (item: any) => {
  editedItem.value = { ...item }
  dialogDelete.value = true
}

const deleteItemConfirm = async () => {
  const apiUrl = toggleSelection.value === 'website'
    ? `${BASE_URL}/api/v1/media-link/delete?id=${editedItem.value.id}`
    : `${BASE_URL}/api/v1/keyword/delete?id=${editedItem.value.id}`

  const headers = new Headers({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  })

  try {
    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers,
    })
    if (!response.ok) {
      throw new Error('Failed to delete item')
    }
    closeDelete()
    snackbarMessage.value = 'Item has been deleted successfully!';
    snackbarColor.value = 'success';
    snackbar.value = true;
    handleCrudSuccess();
  } catch (error) {
    console.error('Error deleting item:', error)
    snackbarMessage.value = 'Error while deleting an item!';
    snackbarColor.value = 'error';
    snackbar.value = true;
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

const handleToggle = (value) => {
  if (value !== toggleSelection.value) {
    toggleSelection.value = value;
  }
}

const getTimer = computed(async () => {
  const value = await fetchTimerValue()
  timerValue.value = value || 0
  return timerValue.value
})

watch([currentPage, itemsPerPage, toggleSelection], () => {
  loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });
})

onMounted(async () => {
  await getTimer.value
  loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });
})
</script>

<template>
  <!-- <div class="pa-10">
    <v-row class="d-flex align-center justify-space-between">
      <v-col cols="12" md="4" class="d-flex align-start">
        <v-btn-toggle v-model="toggleSelection" class="mt-2">
          <v-btn :value="'website'" color="primary" @click="handleToggle('website')"
            :active="toggleSelection === 'website'">Website Registration</v-btn>
          <v-btn :value="'keyword'" color="primary" @click="handleToggle('keyword')"
            :active="toggleSelection === 'keyword'">Keyword Registration</v-btn>
        </v-btn-toggle>
      </v-col>

      <v-col v-if="toggleSelection === 'website'" cols="12" md="2" class="d-flex justify-end align-center">
        <v-file-input label="Upload CSV" accept=".csv" @change="handleFileUpload" prepend-icon="mdi-upload"
          class="upload-bg-color" outlined dense />
      </v-col>

      <v-col cols="12" md="6" class="d-flex justify-end align-center">
        <v-dialog v-model="timerDialog" max-width="400px" v-if="toggleSelection === 'website'">
          <template v-slot:activator="{ props }">
            <v-btn class="mx-2 timer-bg-color" color="black" variant="outlined" rounded :append-icon="IconCalendar"
              v-bind="props"><span style="color: #11BD37; margin-right: 5px;">{{ timerValue }}M</span>Timer</v-btn>
          </template>

<v-card class="d-flex flex-column align-center pa-10 ga-5">
  <v-card-title>
    <span class="text-h5">Set Timer</span>
  </v-card-title>
  <v-card-text class="w-100">
    <v-container class="pa-0">
      <v-row>
        <v-col cols="12">
          <v-text-field v-model="timerValue" type="number" label="Minutes" min="1" class="w-100"></v-text-field>
        </v-col>
      </v-row>
    </v-container>
  </v-card-text>
  <v-card-actions class="d-flex w-100">
    <v-col cols="6">
      <v-btn class="w-100" color="black" variant="outlined" @click="closeTimerDialog">Cancel</v-btn>
    </v-col>
    <v-col cols="6">
      <v-btn :disabled="timerValue === null || timerValue <= 0" class="w-100" color="primary" variant="flat"
        @click="confirmTimer">OK</v-btn>
    </v-col>
  </v-card-actions>
</v-card>
</v-dialog>

<v-text-field v-model="searchQuery" density="comfortable" label="Search" :prepend-inner-icon="getIcon('aesl-search')"
  :clearable="true" @click:clear="onSearchClear" variant="outlined" hide-details single-line
  class="w-33 mx-2 search-bg-color" />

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
        <v-btn :disabled="!isFormValid" class="w-100" color="primary" variant="flat" @click="save">Submit</v-btn>
      </v-col>
    </v-card-actions>
  </v-card>
</v-dialog>
</v-col>
</v-row>
</div> -->

  <div class="d-flex align-center justify-space-between">
    <v-btn-toggle v-model="toggleSelection" class="mt-2">
      <v-btn :value="'website'" color="primary" @click="handleToggle('website')"
        :active="toggleSelection === 'website'">
        Website Registration
      </v-btn>
      <v-btn :value="'keyword'" color="primary" @click="handleToggle('keyword')"
        :active="toggleSelection === 'keyword'">
        Keyword Registration
      </v-btn>
    </v-btn-toggle>

    <div class="d-flex align-center">
      <v-file-input v-if="toggleSelection === 'website'" label="Upload CSV" accept=".csv" @change="handleFileUpload"
        class="upload-bg-color mx-2" outlined dense style="width: 250px;" />

      <v-dialog v-model="timerDialog" max-width="400px" v-if="toggleSelection === 'website'">
        <template v-slot:activator="{ props }">
          <v-btn class="mx-2 timer-bg-color" color="black" variant="outlined" rounded :append-icon="IconCalendar"
            v-bind="props">
            <span style="color: #11BD37; margin-right: 5px;">{{ timerValue }}M</span> Timer
          </v-btn>
        </template>
        <v-card class="d-flex flex-column align-center pa-10 ga-5">
          <v-card-title>
            <span class="text-h5">Set Timer</span>
          </v-card-title>
          <v-card-text class="w-100">
            <v-container class="pa-0">
              <v-row>
                <v-col cols="12">
                  <v-text-field v-model="timerValue" type="number" label="Minutes" min="1" class="w-100">
                  </v-text-field>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions class="d-flex w-100">
            <v-col cols="6">
              <v-btn class="w-100" color="black" variant="outlined" @click="closeTimerDialog">Cancel</v-btn>
            </v-col>
            <v-col cols="6">
              <v-btn :disabled="timerValue === null || timerValue <= 0" class="w-100" color="primary" variant="flat"
                @click="confirmTimer">
                OK
              </v-btn>
            </v-col>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <v-text-field v-model="searchQuery" density="comfortable" label="Search"
        :prepend-inner-icon="getIcon('aesl-search')" :clearable="true" @click:clear="onSearchClear" variant="outlined"
        hide-details single-line class="mx-2 search-bg-color" style="width: 250px;" />

      <v-dialog v-model="dialog" max-width="500px">
        <template v-slot:activator="{ props }">
          <v-btn class="mx-2" color="primary" v-bind="props" :prepend-icon="IconPlus">
            {{ toggleSelection === 'website' ? 'Add Website' : 'Add Keyword' }}
          </v-btn>
        </template>
        <v-card class="d-flex flex-column align-center pa-10 ga-5">
          <v-card-title>
            <span class="text-h5">{{ formTitle }}</span>
          </v-card-title>
          <v-card-text class="w-100">
            <v-container class="pa-0">
              <v-row>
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
              <v-btn :disabled="!isFormValid" class="w-100" color="primary" variant="flat" @click="save">
                Submit
              </v-btn>
            </v-col>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </div>

  <v-data-table-server v-model:items-per-page="itemsPerPage" :headers="headers" :items="serverItems"
    :items-length="totalItems" :loading="loading"
    item-value="toggleSelection === 'website' ? 'siteName' : 'keywordName'" @update:options="loadItems">
    <template v-slot:top>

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
      {{ (currentPage - 1) * itemsPerPage + index + 1 }}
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
  <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
    {{ snackbarMessage }}
  </v-snackbar>
</template>

<style scoped>
.upload-bg-color,
.timer-bg-color,
.search-bg-color {
  background-color: #FFF;
}
</style>