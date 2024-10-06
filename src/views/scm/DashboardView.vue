<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import ReusableResultCard from '../scm/Reusable/ReusableResultCard.vue'
import IconCalendar from '~icons/aes-light-date-time/calendar';
import KeywordsIcon from '@/assets/images/scm-global/keywords.svg'
import WebsitesIcon from '@/assets/images/scm-global/websites.svg'
import ResultIcon from '@/assets/images/scm-global/result.svg'

const BASE_URL = 'http://172.17.17.109/mediabe'
const token = localStorage.getItem('token')

const selectedKeyword = ref(null);
const keywords = ref([]);
const fromDate = ref<Date | null>(null);
const toDate = ref<Date | null>(null);

const isFromDatePickerShown = ref(false);
const isToDatePickerShown = ref(false);

const snackbar = ref(false);
const snackbarMessage = ref('');
const snackbarColor = ref('');

const formattedFromDate = computed(() => {
    return fromDate.value
        ? `${fromDate.value.getFullYear()}-${(fromDate.value.getMonth() + 1).toString().padStart(2, '0')}-${fromDate.value.getDate().toString().padStart(2, '0')}`
        : '';
});

const formattedToDate = computed(() => {
    return toDate.value
        ? `${toDate.value.getFullYear()}-${(toDate.value.getMonth() + 1).toString().padStart(2, '0')}-${toDate.value.getDate().toString().padStart(2, '0')}`
        : '';
});

const cardData = ref([
    {
        icon: KeywordsIcon,
        label: 'Number of keywords',
        value: 0,
        color: '#F44771'
    },
    {
        icon: WebsitesIcon,
        label: 'Total Reg. Websites',
        value: 0,
        color: '#66D8D8'
    },
    {
        icon: ResultIcon,
        label: 'Total Result',
        value: 0,
        color: '#8CE182'
    }
])

const fetchKeywords = async () => {
    const url = `${BASE_URL}/api/v1/keyword/fetch-keyword`
    const headers = new Headers({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
    });

    try {
        const response = await fetch(url, { headers });
        if (!response.ok) {
            throw new Error('Failed to fetch keywords from API');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching keywords:', error);
        return [];
    }
};

const fetchWebsites = async () => {
    const url = `${BASE_URL}/api/v1/media-link/fetchAll`
    const headers = new Headers({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
    });

    try {
        const response = await fetch(url, { headers });
        if (!response.ok) {
            throw new Error('Failed to fetch websites from API');
        }
        const data = await response.json();
        return data.totalElements;
    } catch (error) {
        console.error('Error fetching websites:', error);
        return [];
    }
};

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

    const keywordParam = selectedKeyword.value ? `&keyword=${selectedKeyword.value}` : '';
    const dateFilterParam = formattedFromDate.value && formattedToDate.value
        ? `&startDate=${formattedFromDate.value}&endDate=${formattedToDate.value}`
        : '';
    const url = `${BASE_URL}/api/v1/web-scraping/fetchAll?page=${page - 1}&size=${itemsPerPage}&field=id${keywordParam}${dateFilterParam}`;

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
        return {
            items: data.content,
            total: data.totalElements,
        };
    } catch (error) {
        console.error('Error fetching data:', error);
        return { items: [], total: 0 };
    }
};

const itemsPerPage = ref(100);
const headers = ref([
    { title: 'Date & Time', align: 'start', sortable: false, key: 'createdAt', width: '20%' },
    { title: 'Keywords', align: 'start', sortable: false, key: 'keyword', width: '20%' },
    { title: 'Header', align: 'start', sortable: false, key: 'headerurl', width: '60%' }
]);
const serverItems = ref([])
const loading = ref(true)
const totalKeywords = ref(0)
const totalWebsties = ref(0)
const totalItems = ref(0)
let intervalId: number | null = null

const currentPage = ref(1)

const loadItems = async ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
    loading.value = true;
    currentPage.value = page;

    const [keywordData, websiteData, itemsData] = await Promise.all([
        fetchKeywords(),
        fetchWebsites(),
        fetchItems({ page, itemsPerPage, sortBy })
    ]);

    keywords.value = keywordData
        .map((keyword: { id: number, keywordName: string }) => keyword.keywordName)

    serverItems.value = itemsData.items;
    totalItems.value = itemsData.total;

    cardData.value[0].value = keywordData.length;
    cardData.value[1].value = websiteData;
    cardData.value[2].value = totalItems.value;

    loading.value = false;
};

// const loadItems = ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
//     loading.value = true;
//     currentPage.value = page;
//     fetchItems({ page, itemsPerPage, sortBy }).then(({ items, total }) => {      
//         serverItems.value = items;
//         totalItems.value = total;

//         cardData.value[0].value = totalKeywords.value
//         cardData.value[1].value = totalWebsties.value
//         cardData.value[2].value = totalItems.value

//         loading.value = false;
//     });
// };

const formatDate = (datetime: string) => {
    const date = new Date(datetime);
    return date.toLocaleString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
};

const resetFilter = () => {
    selectedKeyword.value = null;
    fromDate.value = null;
    toDate.value = null;

    snackbarMessage.value = 'Filter has been reset!';
    snackbarColor.value = 'success';
    snackbar.value = true;
};

onMounted(async () => {
    // const keywordData = await fetchKeywords();
    // keywords.value = keywordData
    //     .map((keyword: { id: number, keywordName: string }) => keyword.keywordName)
    //.sort((a, b) => a.localeCompare(b));  

    //totalKeywords.value = keywordData.length;

    loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });

    intervalId = setInterval(() => {
        currentPage.value = 1;
        loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });
    }, 60000);  // 60 seconds    
});

onUnmounted(() => {
    if (intervalId) {
        clearInterval(intervalId);
    }
});

watch([selectedKeyword, toDate], () => {
    currentPage.value = 1;
    serverItems.value = [];
    loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });
});
</script>

<template>
    <div class="d-flex align-center justify-space-between">
        <div class="d-flex align-center">
            <span class="key-result">Key Results</span>
        </div>

        <div class="d-flex align-center" style="gap: 16px;">
            <v-select v-model="selectedKeyword" :items="keywords" item-text="keyword" item-value="keywordName"
                label="Keyword" return-object class="selectKeyword-bg-color" style="width: 300px;"></v-select>

            <v-menu v-model="isFromDatePickerShown">
                <template #activator="{ props }">
                    <v-text-field v-bind="props" v-model="formattedFromDate" label="From Date" readonly
                        :append-inner-icon="IconCalendar" class="fromDate-bg-color" style="width: 300px;" />
                </template>
                <v-date-picker width="100%" v-model="fromDate" :max="toDate" :hide-header="true"
                    @update:modelValue="isFromDatePickerShown = false"></v-date-picker>
            </v-menu>

            <v-menu v-model="isToDatePickerShown">
                <template #activator="{ props }">
                    <v-text-field v-bind="props" v-model="formattedToDate" label="To Date" readonly
                        :append-inner-icon="IconCalendar" class="toDate-bg-color" style="width: 300px;" />
                </template>
                <v-date-picker width="100%" v-model="toDate" :min="fromDate" :hide-header="true"
                    @update:modelValue="isToDatePickerShown = false"></v-date-picker>
            </v-menu>

            <v-btn @click="resetFilter" color="primary" style="width: 200px;">Reset Filter</v-btn>
        </div>
    </div>

    <div class="d-flex flex-wrap ga-1">
        <div v-for="(card, index) in cardData" :key="index" style="flex: 1 1 33%; max-width: 33%;">
            <ReusableResultCard :icon="card.icon" :label="card.label" :value="card.value" :color="card.color" />
        </div>
    </div>

    <v-data-table-server v-model:items-per-page="itemsPerPage" :headers="headers" :items="serverItems"
        :items-length="totalItems" :loading="loading" item-value="keyword" @update:options="loadItems">
        <template #item.createdAt="{ item }">
            {{ formatDate(item.createdAt) }}
        </template>

        <template #item.headerurl="{ item }">
            <a :href="item.headerurl" target="_blank">{{ item.headercontent }}</a>
        </template>
    </v-data-table-server>
    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
        {{ snackbarMessage }}
    </v-snackbar>
</template>

<style scoped>
.key-result {
    color: #000;
    font-family: Inter;
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 30px;
}

.selectKeyword-bg-color,
.fromDate-bg-color,
.toDate-bg-color {
    background-color: #FFF;
}
</style>