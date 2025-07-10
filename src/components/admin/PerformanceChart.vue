<template>
    <div class="chart-container">
        <canvas ref="chartCanvas"></canvas>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Chart from 'chart.js/auto'

const chartCanvas = ref(null)
let chartInstance = null

onMounted(() => {
    if (chartCanvas.value) {
        chartInstance = new Chart(chartCanvas.value.getContext('2d'), {
            type: 'line',
            data: {
                // Chart data from original JS
            },
            options: {
                // Chart options
            }
        })
    }
})

onBeforeUnmount(() => {
    if (chartInstance) {
        chartInstance.destroy()
    }
})
</script>