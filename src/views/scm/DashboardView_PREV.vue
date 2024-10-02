<script lang="ts" setup>
import { ref } from 'vue';

// Dessert items data
const resultItems = [
    { dateTime: new Date(), keyword: 'Vue.js', header: 'https://vuejs.org/' },
    { dateTime: new Date(), keyword: 'Vuetify', header: 'https://vuetifyjs.com/' },
    { dateTime: new Date(), keyword: 'JavaScript', header: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    { dateTime: new Date(), keyword: 'TypeScript', header: 'https://www.typescriptlang.org/' },
    { dateTime: new Date(), keyword: 'HTML', header: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    { dateTime: new Date(), keyword: 'CSS', header: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
    { dateTime: new Date(), keyword: 'Node.js', header: 'https://nodejs.org/' },
    { dateTime: new Date(), keyword: 'React', header: 'https://reactjs.org/' },
    { dateTime: new Date(), keyword: 'Angular', header: 'https://angular.io/' },
    { dateTime: new Date(), keyword: 'Svelte', header: 'https://svelte.dev/' },
    { dateTime: new Date(), keyword: 'Vue.js', header: 'https://vuejs.org/' }
];

// Mock API for fetching paginated data
const FakeAPI = {
    async fetch({
        page,
        itemsPerPage,
        sortBy,
    }: {
        page: number;
        itemsPerPage: number;
        sortBy: Array<{ key: string; order: string }>;
    }) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const start = (page - 1) * itemsPerPage;
                const end = start + itemsPerPage;
                const items = resultItems.slice();

                // Sort if `sortBy` is provided
                if (sortBy.length) {
                    const { key, order } = sortBy[0];
                    items.sort((a, b) => {
                        const aValue = a[key as keyof typeof a];
                        const bValue = b[key as keyof typeof b];

                        if (aValue instanceof Date && bValue instanceof Date) {
                            // For date comparison
                            return order === 'desc' 
                                ? bValue.getTime() - aValue.getTime() 
                                : aValue.getTime() - bValue.getTime();
                        } else if (typeof aValue === 'string' && typeof bValue === 'string') {
                            // For string comparison
                            return order === 'desc'
                                ? bValue.localeCompare(aValue)
                                : aValue.localeCompare(bValue);
                        } else {
                            // For other types (fallback)
                            return 0;
                        }
                    });
                }

                const paginated = items.slice(start, end);

                resolve({ items: paginated, total: items.length });
            }, 500);
        });
    },
};

// Reactive properties
const itemsPerPage = ref(10);
const headers = ref([
    { title: 'Date & Time', align: 'start', sortable: true, key: 'dateTime', width: '33%' },
    { title: 'Keywords', align: 'start', sortable: true, key: 'keyword', width: '33%' },
    { title: 'Header', align: 'start', sortable: false, key: 'header', width: '34%' }
]);
const serverItems = ref([]);
const loading = ref(true);
const totalItems = ref(0);

// Function to load items from the API
const loadItems = ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
    loading.value = true;
    FakeAPI.fetch({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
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

// Initial data load
loadItems({ page: 1, itemsPerPage: itemsPerPage.value, sortBy: [] });
</script>

<template>
    <v-data-table-server v-model:items-per-page="itemsPerPage" :headers="headers" :items="serverItems"
        :items-length="totalItems" :loading="loading" item-value="name" @update:options="loadItems">
        <template #item.dateTime="{ item }">
            {{ formatDate(item.dateTime) }}
        </template>

        <template #item.header="{ item }">
            <a :href="item.header" target="_blank">{{ item.header }}</a>
        </template>
    </v-data-table-server>
</template>

<style scoped></style>