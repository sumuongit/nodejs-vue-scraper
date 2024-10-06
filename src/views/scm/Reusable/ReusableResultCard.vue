<script setup>
const props = defineProps({
    icon: String,
    color: String,
    label: String,
    value: [String, Number],
})
</script>

<template>
    <v-card class="d-flex justify-start pa-8 elevation-0">
        <div class="d-flex align-center">
            <div :style="{ backgroundColor: color, padding: '20px', borderRadius: '50%' }">
                <v-img :src="icon" width="24" alt="icon" />
            </div>
            <div class="d-flex flex-column ml-4">
                <span class="value" :style="{ color: color }">{{ value }}</span>
                <span class="label">{{ label }}</span>
            </div>
        </div>
    </v-card>
</template>

<style scoped>
.v-card {
    border-radius: 8px;
    border: 1px solid #DFE3E8;
    background: #FFF;
}

.value {
    font-family: Inter;
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 32px;
    letter-spacing: -0.48px;
}

.label {
    color: #49454F;
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
}
</style>
