<template>
    <div class="tab-content active" id="dashboard-tab">
        <!-- Summary Cards -->
       <!--  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <SummaryCard title="Pending Submissions" :value="dashboard.pending" icon="fas fa-file-alt"
                bg="bg-primary-color" trend="up" change="0%" note="from last week" />
            <SummaryCard title="In Review" :value="dashboard.inReview" icon="fas fa-spinner" bg="bg-secondary-color"
                trend="down" change="5%" note="from last week" />
            <SummaryCard title="Completed Projects" :value="dashboard.completed" icon="fas fa-check-circle"
                bg="bg-accent-color" trend="up" change="18%" note="from last month" />
            <SummaryCard title="Outstanding Payments" :value="'$' + dashboard.outstandingPayments"
                icon="fas fa-dollar-sign" bg="bg-red-500" trend="up" change="8%" note="from last month" />
        </div> -->

        <!-- Recent Submissions + Upcoming Deadlines -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
                <!-- <RecentSubmissions :submissions="dashboard.submissions" /> -->
            </div>
            <div class="lg:col-span-1 space-y-6">
                <!-- <UpcomingDeadlines :deadlines="dashboard.deadlines" /> -->
                <!-- <QuickStats :stats="dashboard.stats" /> -->
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useAppStore } from './../../../store/appStore'
import SummaryCard from '../../../components/SummaryCard.vue'
import RecentSubmissions from '../../../components/RecentSubmissions.vue'
import UpcomingDeadlines from '../../../components/UpcomingDeadline.vue'
//import QuickStats from '../../../components/QuickStats.vue'

const st = useAppStore()

onMounted(() => {
    st.fetchInitialPageClientsubmissions
})

const dashboard = computed( () => st.clientsubmissions.items)
</script>
  
