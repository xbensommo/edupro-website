<template>
    <div class="bg-white p-4 rounded-2xl shadow-md">
        <h2 class="text-lg font-bold mb-4">Upcoming Deadlines</h2>
        <ul v-if="deadlines.length">
            <li v-for="(deadline, index) in deadlines" :key="index" class="py-2 border-b last:border-b-0">
                <p class="font-semibold">{{ deadline.task }}</p>
                <p class="text-sm text-gray-500">{{ deadline.date }}</p>
            </li>
        </ul>
        <p v-else class="text-gray-500 text-sm">No upcoming deadlines.</p>
    </div>
</template>

<script setup>
defineProps({
    deadlines: Array
})
</script>
  
