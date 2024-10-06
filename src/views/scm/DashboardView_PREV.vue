<script lang="ts" setup>
import { ref, computed } from 'vue';
import IconCalendar from '~icons/aes-light-date-time/calendar';

const resultItems = [
    { dateTime: new Date('2023-09-01T08:00:00'), keyword: 'Vue.js', header: 'https://vuejs.org/' },
    { dateTime: new Date('2023-09-02T09:30:00'), keyword: 'Vuetify', header: 'https://vuetifyjs.com/' },
    { dateTime: new Date('2023-09-03T10:15:00'), keyword: 'JavaScript', header: 'https://developer.mozilla.org/' },
];

const fromDate = ref<Date | null>(null);
const toDate = ref<Date | null>(null);

const isFromDatePickerShown = ref(false);
const isToDatePickerShown = ref(false);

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

const filteredItems = computed(() => {
    if (fromDate.value && toDate.value) {
        return resultItems.filter(item => {
            const itemDate = item.dateTime;
            return itemDate >= fromDate.value && itemDate <= toDate.value;
        });
    } else {
        return resultItems;
    }
});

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

const resetDates = () => {
    fromDate.value = null;
    toDate.value = null;
};

const headers = [
    { title: 'Date & Time', align: 'start', key: 'dateTime', width: '33%' },
    { title: 'Keywords', align: 'start', key: 'keyword', width: '33%' },
    { title: 'Header', align: 'start', key: 'header', width: '34%' }
];
</script>

<template>
    <v-row>
        <v-col cols="12" md="2">
            <v-menu v-model="isFromDatePickerShown">
                <template #activator="{ props }">
                    <v-text-field v-bind="props" v-model="formattedFromDate" label="From Date" readonly
                        :append-inner-icon="IconCalendar" />
                </template>
                <v-date-picker width="100%" v-model="fromDate" :max="toDate" :hide-header="true"
                    @update:modelValue="isFromDatePickerShown = false"></v-date-picker>
            </v-menu>
        </v-col>

        <v-col cols="12" md="2">
            <v-menu v-model="isToDatePickerShown">
                <template #activator="{ props }">
                    <v-text-field v-bind="props" v-model="formattedToDate" label="To Date" readonly
                        :append-inner-icon="IconCalendar" />
                </template>
                <v-date-picker width="100%" v-model="toDate" :min="fromDate" :hide-header="true"
                    @update:modelValue="isToDatePickerShown = false"></v-date-picker>
            </v-menu>
        </v-col>

        <v-col cols="12" md="2">
            <v-btn @click="resetDates" color="primary">Reset Dates</v-btn>
        </v-col>
    </v-row>

    <v-data-table :headers="headers" :items="filteredItems">
        <template #item.dateTime="{ item }">
            {{ formatDate(item.dateTime) }}
        </template>

        <template #item.header="{ item }">
            <a :href="item.header" target="_blank">{{ item.header }}</a>
        </template>
    </v-data-table>
</template>

<style scoped></style>
