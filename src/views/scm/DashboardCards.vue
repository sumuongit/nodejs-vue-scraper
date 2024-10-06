<script setup>
import { ref, onMounted } from 'vue'
import ReusableResultCard from '../scm/Reusable/ReusableResultCard.vue'
import KeywordsIcon from '@/assets/images/scm-global/keywords.svg'
import WebsitesIcon from '@/assets/images/scm-global/websites.svg'
import ResultIcon from '@/assets/images/scm-global/result.svg'

const apiData = ref({
    keywords: 120,
    websites: 50,
    result: 500
})

const cardData = ref([
    {
        icon: KeywordsIcon,
        label: 'Number of keywords',
        value: apiData.value.keywords,
        color: '#F44771'
    },
    {
        icon: WebsitesIcon,
        label: 'Total Reg. Websites',
        value: apiData.value.websites,
        color: '#66D8D8'
    },
    {
        icon: ResultIcon,
        label: 'Total Result',
        value: apiData.value.result,
        color: '#8CE182'
    }
])

onMounted(() => {
    // Simulate API call and update apiData
    // apiData.value = await fetchDataFromAPI()  

    cardData.value[0].value = apiData.value.keywords
    cardData.value[1].value = apiData.value.websites
    cardData.value[2].value = apiData.value.result
})
</script>

<template>
    <div class="d-flex flex-wrap">
        <div v-for="(card, index) in cardData" :key="index" class="pa-2" style="flex: 1 1 33%; max-width: 33%;">
            <ReusableResultCard :icon="card.icon" :label="card.label" :value="card.value" :color="card.color" />
        </div>
    </div>
</template>