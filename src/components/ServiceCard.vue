<template>
    <div class="bg-blue-50 p-6 rounded-lg shadow-md">
        <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <slot name="icon"></slot>
        </div>
        <h3 class="text-xl font-semibold mb-2">{{ title }}</h3>
        <p class="text-gray-600">{{ description }}</p>
    </div>
</template>

<script setup>
defineProps({
    title: String,
    description: String
});
</script>