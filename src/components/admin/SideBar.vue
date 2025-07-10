<template>
    <aside id="sidebar" class="bg-white w-64 shadow-lg transition-all duration-300 transform z-20 h-full"
        :class="{ '-translate-x-full': !isOpen }">
        <!-- Sidebar content from original HTML -->
        <div class="p-6">
            <div class="flex items-center space-x-3">
                <div class="bg-primary p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <!-- ... -->
                    </svg>
                </div>
                <h1 class="heading text-xl font-bold text-primary">EduPro <span class="text-secondary">Admin</span></h1>
            </div>
        </div>
        <!-- Rest of sidebar content -->
    </aside>
</template>

<script setup>
defineProps({
    isOpen: Boolean
})
</script>