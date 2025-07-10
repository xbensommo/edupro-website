<template>
    <main class="flex-1 overflow-y-auto bg-neutral-light p-6">
        <div class="mb-6">
            <h1 class="heading text-2xl font-bold text-gray-800">Dashboard Overview</h1>
            <p class="text-gray-600">Welcome back, John! Here's what's happening today.</p>
        </div>

        <MetricCards />
        <!-- <ChartsSection />
        <DeadlineTracker /> -->
        <!-- Other sections -->
    </main>
</template>

<script setup>
import MetricCards from './MetricCard.vue'
/* import ChartsSection from './ChartsSection.vue' */
/* import DeadlineTracker from './DeadlineTracker.vue' */
</script>