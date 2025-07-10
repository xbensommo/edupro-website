<template>
    <div class="bg-white p-4 rounded-2xl shadow-md">
        <h2 class="text-lg font-bold mb-4">Quick Stats</h2>
        <div class="space-y-3">
            <div v-for="(value, key) in stats" :key="key">
                <div class="flex justify-between text-sm font-medium text-gray-600 mb-1">
                    <span>{{ labelize(key) }}</span>
                    <span>{{ value }}%</span>
                </div>
                <div class="w-full bg-gray-200 h-2 rounded">
                    <div class="bg-blue-500 h-full rounded" :style="{ width: value + '%' }"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    stats: Object
})

function labelize(str) {
    return str
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, s => s.toUpperCase())
        .trim()
}
</script>
  
