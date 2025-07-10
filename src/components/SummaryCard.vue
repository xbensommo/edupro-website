<template>
    <div class="bg-white rounded-2xl p-4 shadow-md flex items-center gap-4">
        <div :class="['text-white p-3 rounded-full', bg]">
            <i :class="[icon, 'text-xl']"></i>
        </div>
        <div class="flex-1">
            <p class="text-sm font-semibold text-gray-600">{{ title }}</p>
            <h3 class="text-xl font-bold">{{ value }}</h3>
            <div class="text-xs text-gray-500">
                <span :class="trend === 'up' ? 'text-green-500' : 'text-red-500'">
                    <i :class="trend === 'up' ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"></i>
                    {{ change }}
                </span>
                <span> {{ note }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: String,
    value: [String, Number],
    icon: String,
    bg: String,
    trend: String, // 'up' or 'down'
    change: String,
    note: String
})
</script>
  
