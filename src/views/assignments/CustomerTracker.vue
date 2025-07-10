<template>
  <div>
    <h2 class="text-2xl font-serif">My Submissions</h2>
    <ul v-if="assignments.length">
      <li v-for="item in assignments" :key="item.id" class="p-4 border mb-2 rounded shadow-sm">
        <p><strong>Title:</strong> {{ item.title }}</p>
        <p><strong>Status:</strong> {{ item.status }}</p>
        <p><strong>Deadline:</strong> {{ item.deadline?.toDate().toLocaleDateString() }}</p>
        <p v-if="item.consultantName"><strong>Consultant:</strong> {{ item.consultantName }}</p>
        <button v-if="item.status === 'Completed' && !item.rated" @click="rateAssignment(item.id)">
          Rate Consultant
        </button>
      </li>
    </ul>
    <p v-else>No submissions yet.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../../..firebase'
//import { db } from '@/utils/firebase'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { useAuthStore } from '@/store/authStore'

const auth = useAuthStore()
const assignments = ref([])

onMounted(() => {
  const q = query(collection(db, 'assignments'), where('customerId', '==', auth.user.uid))
  onSnapshot(q, (snap) => {
    assignments.value = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const rateAssignment = (assignmentId) => {
  // Open modal to rate (modal logic not shown here)
  alert(`Rate for ${assignmentId}`)
}
</script>
