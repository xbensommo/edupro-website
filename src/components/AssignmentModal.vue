<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-300 bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div class="p-6 border-b border-neutral-light flex justify-between items-center">
        <h3 class="text-xl font-bold text-gray-800">Assign Assignment to {{ consultantName }}</h3>
        <button @click="closeModal" class="text-gray-500 hover:text-gray-700">
          <i class="fas fa-times text-2xl"></i>
        </button>
      </div>

      <div class="p-6">
        <!-- <div class="mb-4">
          <input
            type="text"
            v-model="searchTerm"
            @input="debouncedSearch"
            placeholder="Search unassigned assignments by title..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT"
          />
        </div> -->

        <Loader :loading="loadingSubmissions" />
        <div v-if="!loadingSubmissions">
          <div v-if="unassignedSubmissions.length > 0">
            <p class="text-sm text-gray-600 mb-4">Select an assignment to assign:</p>
            <ul class="divide-y divide-neutral-light border border-neutral-light rounded-lg">
              <li v-for="submission in unassignedSubmissions" :key="submission.id"
                @click="selectAssignment(submission)"
                :class="{
                  'p-4 cursor-pointer hover:bg-neutral-light transition-colors duration-150 flex justify-between items-center': true,
                  'bg-blue-100': selectedAssignment && selectedAssignment.id === submission.id
                }">
                <div>
                  <p class="font-medium text-gray-800">{{ submission.title || 'Untitled Submission' }}</p>
                  <p class="text-sm text-gray-600">Type: {{ submission.type }}</p>
                  <p class="text-xs text-gray-500">Submitted: {{ new Date(submission.date).toLocaleDateString() }}</p>
                </div>
                <i v-if="selectedAssignment && selectedAssignment.id === submission.id" class="fas fa-check-circle text-green-500 text-lg"></i>
              </li>
            </ul>
          </div>
          <div v-else class="text-center py-6 text-gray-600 italic">
            No unassigned submissions available {{ searchTerm ? 'matching your search.' : '.' }}
          </div>
        </div>
      </div>

      <div class="p-6 border-t border-neutral-light flex justify-end space-x-3">
        <button @click="closeModal"
          class="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-150">
          Cancel
        </button>
        <button @click="confirmAssignment" :disabled="!selectedAssignment"
          :class="{
            'px-5 py-2 rounded-lg text-white font-medium transition-colors duration-150': true,
            'bg-primary hover:bg-primary-dark': selectedAssignment,
            'bg-gray-400 cursor-not-allowed': !selectedAssignment
          }">
          Assign
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useConsultantStore } from '@/stores/consultantStore';
import Loader from '@/components/Loader.vue';

const st = useConsultantStore();

const props = defineProps({
  isOpen: { type: Boolean, required: true },
  consultantId: { type: String, required: true },
  consultantName: { type: String, required: true },
});

const emit = defineEmits(['close', 'assign']);

const loadingSubmissions = ref(false);
const selectedAssignment = ref(null);


// The computed property now directly reflects the items from the store.
// When filters/search are applied via the store actions, st.clientsubmissions.items
// will already contain the relevant filtered/searched results.
const unassignedSubmissions = computed(() => st.clientsubmissions.items || []);

// Function to fetch and apply filters/search
const fetchAndFilterSubmissions = async () => {
  loadingSubmissions.value = true;
  try {
    // 1. Always apply the 'unassigned' filter
    await st.applyClientsubmissionsFilters({
      assignedConsultantId: null
    });
  } catch (error) {
    console.error('Error loading submissions:', error);
    // You might want a more user-friendly error message here
  } finally {
    loadingSubmissions.value = false;
  }
};


// Watch for modal open/close
watch(() => props.isOpen, async (newVal) => {
  if (newVal) {
    await fetchAndFilterSubmissions(); // Fetch initial unassigned submissions
  } else {
    selectedAssignment.value = null;
    
    await st.applyClientsubmissionsFilters({});
    await st.clearClientsubmissionsSearch();
  }
}, { immediate: true }); // immediate: true to run on initial component mount if isOpen is true

const closeModal = () => emit('close');

const selectAssignment = (submission) => {
  selectedAssignment.value = submission;
};

const confirmAssignment = () => {
  if (selectedAssignment.value) {
    emit('assign', {
      assignmentId: selectedAssignment.value.id,
      consultantId: props.consultantId,
      assignmentTitle: selectedAssignment.value.title || 'Untitled',
    });
    closeModal();
  }
};
</script>

<style scoped>
.max-h-\[90vh\] {
  max-height: 90vh;
}
</style>