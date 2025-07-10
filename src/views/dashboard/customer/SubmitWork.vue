<template>
    <!-- Submit Work Tab -->
    <div class="tab-content active" id="submit-work-tab">
        <div class="card p-8">
            <h2 class="text-2xl font-bold text-accent-color mb-6">Submit New Work</h2>
            <Loader :loading="submiting" />
            <form @submit.prevent="submitWork()" v-if="!submiting">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label class="form-label" for="title">Title</label>
                        <input type="text" v-model="title" id="title" class="form-input"
                            placeholder="Enter submission title">
                    </div>

                    <div>
                        <label class="form-label" for="type">Type</label>
                        <select id="type" class="form-input" v-model="type">
                            <option value="">Select submission type</option>
                            <option value="essay">Essay</option>
                            <option value="research">Research Paper</option>
                            <option value="project">Project</option>
                            <option value="presentation">Presentation</option>
                            <option value="assignment">Assignment</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>

                <div class="mb-6">
                    <label class="form-label" for="description">Description</label>
                    <textarea id="description" class="form-input" rows="4" placeholder="Describe your submission"
                        v-model="description"></textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label class="form-label" for="deadline">Deadline</label>
                        <input type="date" id="deadline" class="form-input" v-model="deadline">
                    </div>

                    <div>
                        <label class="form-label" for="course">Course</label>
                        <input type="text" v-model="course" id="course" class="form-input"
                            placeholder="Enter submission course">
                    </div>
                </div>

                <div class="mb-6">
                    <label class="form-label">File Upload</label>
                    <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center relative">
                        <i class="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-2"></i>
                        <p class="mb-2">Drag and drop files here or</p>
                        <button type="button" class="btn-primary" @click="triggerFileInput">Browse Files</button>
                        <p class="text-xs text-gray-500 mt-2">Maximum file size: 20MB</p>

                        <!-- Hidden File Input -->
                        <input type="file" ref="fileInput" @change="handleFileUpload" class="hidden"  />
                        <p v-if="fileName" class="text-sm mt-4 text-green-600">Selected: {{ fileName }}</p>
                    </div>
                </div>

                <div class="mb-8">
                    <label class="form-label" for="notes">Additional Notes</label>
                    <textarea id="notes" class="form-input" rows="3" v-model="notes"
                        placeholder="Any additional information for your instructor"></textarea>
                </div>

                <div class="flex justify-end">
                    <!-- <button type="button" class="btn-outline mr-3">Save as Draft</button> -->
                    <button type="submit" class="btn-primary">Submit Work</button>
                </div>

                <!-- Loading Overlay -->
                
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAppStore } from '../../../store/appStore';
import { useRouter } from 'vue-router'
import Loader from '@/components/Loader.vue';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

const st = useAppStore();

const fileInput = ref(null);
const title = ref('')
const fileName = ref('')
const type = ref('')
const description = ref('')
const deadline = ref('')
const course = ref('')
const file = ref(null)
const submiting = computed(() => st.loading)
const notes = ref('')
const router = useRouter();

const triggerFileInput = () => fileInput.value.click();

const handleFileUpload = (e) => {
    const fileC = e.target.files[0];
    if (!fileC) return;

    const maxSize = 20 * 1024 * 1024; // 20MB in bytes

    if (fileC.size <= maxSize) {
        file.value = fileC;
        fileName.value = fileC.name;
    } else {
        // Show user-friendly size information
        const fileSizeMB = (fileC.size / (1024 * 1024)).toFixed(2);
        alert(`File size (${fileSizeMB}MB) exceeds 20MB limit`);
        // Reset file input
        e.target.value = '';
    }
};

const submitWork = async () => {
    if (!file.value) {
        alert('Please select a file.');
        return;
    }
    
    if (!st.currentUser) {
        return window.location.href ="/login";
    }

    try {
        // 1. Upload the file to Firebase Storage
        const storage = getStorage();
        const fileExtension = file.value.name.split('.').pop();
        const filName = `submited_assignments/${fileName.value}_${Date.now()}.${fileExtension}`;
        const fileStorageRef = storageRef(storage, filName);
        const snapshot = await uploadBytes(fileStorageRef, file.value);
        const completedFileUrl = await getDownloadURL(snapshot.ref);
        await st.addClientsubmissions({
            title: title.value,
            type: type.value,
            description: description.value,
            dueDate: deadline.value,
            fileUrl: completedFileUrl,
            notes: notes.value,
            course: course.value,
            fileName: fileName.value,
            createdAt: new Date(),
            assignedConsultantId: null,
            clientId: st.currentUser.id,
            status: "unassigned"
        });
        
        alert('Assignment submitted successfully!');
        
        router.push("/users/panel/my-submissions");
    } catch (error) {
        console.error('Submission error:', error);
        alert(`Error: ${error.message}`);
    } finally {
        resetForm();
    }
};

const resetForm = () => {
    title.value = ''
    type.value = ''
    description.value = ''
    deadline.value = ''
    course.value = ''
    file.value = null
    notes.value = ''
    if (fileInput.value) fileInput.value.value = '';
};
</script>