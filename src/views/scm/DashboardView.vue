<script lang="ts" setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const BASE_URL = 'http://172.17.17.109/mediabe'
const token = localStorage.getItem('token')

const selectedKeyword = ref(null);
// const fromDate = ref(null);
// const toDate = ref(null);
//const selectedDateRange = ref<{ start: string | null, end: string | null }>({ start: null, end: null });
const keywords = ref([]);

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
    // const dateFilterParam = fromDate.value && toDate.value
    //     ? `&fromDate=${fromDate.value}&toDate=${toDate.value}`
    //     : '';

    // const dateRangeParam = selectedDateRange.value.start && selectedDateRange.value.end
    //     ? `&fromDate=${selectedDateRange.value.start}&toDate=${selectedDateRange.value.end}`
    //     : '';
    const url = `${BASE_URL}/api/v1/web-scraping/fetchAll?page=${page - 1}&size=${itemsPerPage}&field=id${keywordParam}`;

    //const url = `${BASE_URL}/api/v1/web-scraping/fetchAll?page=${page - 1}&size=${itemsPerPage}&field=id`;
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
const serverItems = ref([]);
const loading = ref(true);
const totalItems = ref(0);
let intervalId: number | null = null;

const currentPage = ref(1);

const loadItems = ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
    loading.value = true;
    currentPage.value = page;
    fetchItems({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
        serverItems.value = items;
        totalItems.value = total;
        loading.value = false;
    });
};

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

onMounted(async () => {
    const keywordData = await fetchKeywords();
    keywords.value = keywordData
        .map((keyword: { id: number, keywordName: string }) => keyword.keywordName)
    //.sort((a, b) => a.localeCompare(b));;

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

watch([selectedKeyword], () => {    
        currentPage.value = 1;
        loadItems({ page: currentPage.value, itemsPerPage: itemsPerPage.value, sortBy: [] });    
});
</script>

<template>
    <div class="filters">
        <v-select v-model="selectedKeyword" :items="keywords" item-text="keyword" item-value="keywordName"
            label="Select Keyword" return-object class="w-33"></v-select>

        <!-- <v-date-picker v-model="fromDate" label="From Date" class="w-33"></v-date-picker>
        <v-date-picker v-model="toDate" label="To Date" class="w-33"></v-date-picker> -->

        <!-- <v-combobox
      v-model="selectedKeyword"
      :items="keywords"
      label="Select or Type Keyword"
      outlined
      dense
      clearable
      hide-details
    ></v-combobox> -->

        <!-- <v-date-range-picker v-model="selectedDateRange" label="Select Date Range"
            prepend-icon="mdi-calendar"></v-date-range-picker> -->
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
</template>

<style scoped>
/* .filters {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
} */
</style>