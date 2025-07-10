<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard v-for="(metric, index) in metrics" :key="metric.title" :metric="metric" :delay="index + 1" />
    </div>
</template>

<script setup>
import { reactive } from 'vue'
import MetricCard from './MetricCard.vue'

const metrics = reactive([
    {
        title: 'Total Customers',
        value: '1,248',
        // ... other properties
    },
    // ... other metrics
])
</script>