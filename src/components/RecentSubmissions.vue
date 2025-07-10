<template>
    <div class="bg-white p-4 rounded-2xl shadow-md">
        <h2 class="text-lg font-bold mb-4">Recent Submissions</h2>
        <ul v-if="submissions.length">
            <li v-for="(item, index) in submissions" :key="index" class="py-2 border-b last:border-b-0">
                <p class="font-semibold">{{ item.title }}</p>
                <p class="text-sm text-gray-500">
                    {{ item.date }} · Status: <span :class="statusColor(item.status)">{{ item.status }}</span>
                </p>
            </li>
        </ul>
        <p v-else class="text-gray-500 text-sm">No recent submissions found.</p>
    </div>
</template>

<script setup>
defineProps({
    submissions: Array
})

function statusColor(status) {
    switch (status) {
        case 'Pending': return 'text-yellow-500'
        case 'In Review': return 'text-blue-500'
        case 'Completed': return 'text-green-500'
        default: return 'text-gray-400'
    }
}
</script>
  
