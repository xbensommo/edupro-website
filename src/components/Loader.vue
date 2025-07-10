<style scoped>
/* Your existing styles */
@keyframes pulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: .5;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>

<template>
    <div v-if="loading" class="space-y-4">
        <div v-for="n in 3" :key="n" class="flex items-center p-3 bg-neutral-light rounded-xl animate-pulse">
            <div class="w-2 h-2 rounded-full mr-3 bg-gray-300"></div>
            <div class="flex-1">
                <div class="h-4 bg-gray-300 rounded w-3/4 mb-1"></div>
                <div class="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
            <div class="w-6 h-6 bg-gray-300 rounded-full"></div>
        </div>
    </div>
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: true
  }
})
</script>