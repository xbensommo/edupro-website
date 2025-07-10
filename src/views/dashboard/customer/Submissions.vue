<template>
    <div class="tab-content active" id="my-submissions-tab">
        <div class="card p-6">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-accent-color">My Submissions</h2>
            </div>

            <!-- Loading State -->
            <Loader :loading="loading" />

            <!-- Error State -->
            <div v-if="error" class="bg-red-100 text-red-700 p-4 rounded mb-6">
                Error loading submissions
            </div>

            <!-- Empty State -->
            <div v-if="!loading && !totalPages.length" class="text-center py-8">
                <i class="fas fa-inbox text-4xl text-gray-400 mb-3"></i>
                <h3 class="text-xl font-medium">No submissions found</h3>
                <p class="text-gray-500 mt-1">You haven't submitted any work yet.</p>
            </div>

            <!-- Submissions Table -->
            <div v-else class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b border-gray-200">
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Title</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Course</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Deadline</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                            <th class="text-left py-3 px-4 text-sm font-medium text-gray-500">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="sub in totalPages" :key="sub.id" class="border-b border-gray-100 hover:bg-gray-50 ">
                            <td class="py-4 px-4">
                                <div class="font-medium">{{ sub.title }}</div>
                                <div class="text-xs text-gray-500 capitalize">{{ sub.type }}</div>
                            </td>
                            <td class="py-4 px-4">{{ sub.course }}</td>
                            <td class="py-4 px-4">{{ formatDate(sub.dueDate) }}</td>
                            <td class="py-4 px-4">
                                <span :class="statusClass(sub.status)">
                                    {{ statusLabel(sub.status) }}
                                </span>
                            </td>
                            
                            <td class="py-4 px-4">
                                <button @click="viewSubmission(sub)"
                                    class="text-primary hover:text-secondary-dark  mr-2" title="View details"
                                    alt="download">
                                    <i class="fas fa-eye"></i>
                                    View
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>

        <div v-if="showSubmissionModal"
            class="fixed inset-0 bg-gray-300 bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div as="div" class="relative z-40" @close="closeSubmissionModal">
                <div class="p-6 border-b border-neutral-light flex justify-between items-center">
                    
                    <button @click="closeSubmissionModal" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                <div class="fixed inset-0 z-40 w-screen overflow-y-auto">
                    <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">

                        <div
                            class="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                            <div>
                                <div
                                    class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                                    <i class="fas fa-file-alt text-blue-600 text-xl"></i>
                                </div>
                                <div class="mt-3 text-center sm:mt-5">
                                    <h3 class=" font-semibold  text-4xl leading-6 text-gray-900">
                                        Assignment Details
                                    </h3>
                                    <Loader :loading="loading" />

                                    <div v-if="!loading" class="mt-2">
                                        <p class="text-sm text-gray-500 text-left">
                                            <strong>Title:</strong> {{ selectedSubmission?.title }}
                                        </p>
                                        <p class="text-sm text-gray-500 text-left">
                                            <strong>Type:</strong> {{ selectedSubmission?.type }}
                                        </p>
                                        <!-- <p class="text-sm text-gray-500 text-left">
                                            <strong>Assigned On:</strong> {{ new
                                                formatDate(selectedSubmission?.assignmentDate) }}
                                        </p> -->
                                        <!-- <p class="text-sm text-gray-500 text-left">
                                            <strong>Created At:</strong> {{ 
                                                formatDate(selectedSubmission?.createdAt)
                                            }}
                                        </p> -->
                                        <p class="text-sm text-red-600 text-left">
                                            <strong>Due Date:</strong> {{ 
                                                formatDate(selectedSubmission?.dueDate)
                                            }}
                                        </p>
                                        <p class="text-sm text-gray-500 text-left py-5">
                                            <strong>Status : </strong>
                                            <span
                                                :class="{ 'font-medium': true, 'text-green-600': selectedSubmission?.status === 'Done', 'text-yellow-600': selectedSubmission?.status === 'Pending', 'text-blue-600': selectedSubmission?.status === 'Assigned' }">
                                                {{ selectedSubmission?.status }}
                                            </span>
                                        </p>
                                        <hr>
                                        <p v-if="selectedSubmission?.notes" class="text-sm text-gray-500 py-5 text-left">
                                            <strong class="font-bold">Notes:</strong> {{ selectedSubmission?.notes }}
                                        </p>
                                        <hr>
                                        <div v-if="selectedSubmission?.feedback && selectedSubmission.feedback.length > 0"
                                            class="mt-3 py-5 text-left">
                                            <h4 class="font-bold text-gray-700 mb-1">Feedback History:</h4>
                                            <div v-for="(fb, index) in selectedSubmission.feedback" :key="index"
                                                class="bg-gray-100 p-2 rounded-md text-sm mb-1">
                                                <p class="text-gray-800">{{ fb.comments }}</p>
                                                <p class="text-xs text-gray-600">
                                                    - {{ fb.giverName }} ({{ fb.giverType }}) on {{ new
                                                        Date(fb.givenAt.seconds * 1000).toLocaleDateString() }}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-5 sm:mt-6 py-5 flex flex-col space-y-3">
                               
                                <a v-if="selectedSubmission?.completedFileUrl"
                                    :href="selectedSubmission.completedFileUrl" download
                                    @click="downloadFileAndLog(selectedSubmission)"
                                    class="inline-flex w-full justify-center rounded-md bg-secondary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-secondary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                                    <i class="fas fa-download mr-2"></i> Download Completed File
                                </a>

                                <button type="button"
                                    class="inline-flex w-full justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
                                    @click="closeSubmissionModal">
                                    Close
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useAppStore } from '@/store/appStore';
import Loader from '@/components/Loader.vue'
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const store = useAppStore();
const searchQuery = ref(null);
const statusFilter = ref('all');
const loading = computed(() => store.loading)
const error = computed(() => store.error)
const showSubmissionModal = ref(false);
const selectedSubmission = ref(null);

// Status labels and styling
const statusMap = {
    pending: { label: 'Pending', class: 'bg-blue-100 text-blue-800' },
    unassigned: { label: 'unassigned', class: 'bg-blue-100 text-blue-400' },
    review: { label: 'In Review', class: 'bg-yellow-100 text-yellow-800' },
    done: { label: 'done', class: 'bg-green-100 text-green-800' },
    rejected: { label: 'Rejected', class: 'bg-red-100 text-red-800' }
};

// Fetch submissions on component mount
onMounted(() => {
    //store.fetchInitialPageClientsubmissions(store.currentUser.id);

    store.getClientsubmissionsById(store.currentUser.id)
});

// Computed properties
const totalPages = computed(() =>
    store.clientsubmissions.clientsItems
);


// Methods
const formatDate = (dateString) => {
    if (!dateString) return '--';
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

const statusLabel = (status) =>
    statusMap[status]?.label || status.charAt(0).toUpperCase() + status.slice(1);

const statusClass = (status) => {
    const baseClass = 'px-2 py-1 rounded-full text-xs';
    const statusClass = statusMap[status]?.class || 'bg-gray-100 text-gray-800';
    return `${baseClass} ${statusClass}`;
};


const viewSubmission = (submission) => {
    showSubmissionModal.value = true;
    selectedSubmission.value = submission;
};

const downloadFile = (fileUrl, fileName) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.setAttribute('download', fileName || 'submission-file');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Reset pagination when filters change
watch([searchQuery, statusFilter], () => {
    currentPage.value = 1;
});

const downloadFileAndLog = async (submission) => {

    if (!submission || (!submission.completedFileUrl && submission.status === 'done') ) {
        alert('Attempted to download incomplete assignment.');
        return;
    }
    
    if (!confirm('Are you sure you want to proceed with the download?')) return;

    const storage = getStorage();
    const fileUrlToDownload = fileType === 'client' ? submission.fileUrl : submission.completedFileUrl;
    // Extract the path from the gs:// URL
    const gsPath = fileUrlToDownload.replace('gs://edupro/', ''); // Adjust 'edupro' to your bucket name

    try {
        const storageRef = storageRef(storage, gsPath);
        const downloadUrl = await getDownloadURL(storageRef);

        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `${submission.title || 'Assignment_edupro_website'}_${fileType}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log(`Successfully initiated download for: ${submission.title}`);
        console.log('Activity Logged for file download.');

    } catch (error) {
        console.error('Error downloading file or logging activity:', error);
        alert('Failed to download file. Please check permissions or try again later.');
    }
};

const closeSubmissionModal = () => {
    showSubmissionModal.value = false;
    selectedSubmission.value = null;
};

</script>

<style scoped>
/* Add any custom styles if needed */
</style>