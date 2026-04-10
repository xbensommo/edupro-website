<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] flex items-center justify-center py-20 px-6">
    <div
      ref="shellRef"
      class="w-full max-w-3xl bg-white rounded-[40px] shadow-premium border border-[var(--color-border-subtle)] overflow-hidden relative"
    >
      <div
        class="absolute top-0 left-0 h-1.5 bg-[var(--color-primary)] transition-all duration-700"
        :style="{ width: `${(step / 4) * 100}%` }"
      ></div>

      <div class="p-8 md:p-12 lg:p-16">
        <!-- STEP 1 -->
        <div v-if="step === 1" class="step-container">
          <span class="text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-bold mb-4 block">
            Inquiry Phase
          </span>

          <h2 class="font-serif text-4xl md:text-5xl text-[var(--color-secondary)] mb-4 leading-tight">
            How can we assist your <span class="italic">academic journey?</span>
          </h2>

          <p class="text-[var(--color-text-muted)] mb-10 text-base">
            Select a core service to begin your EduPro booking inquiry.
          </p>

          <div class="grid gap-4">
            <button
              v-for="s in ['Tutoring', 'Academic Support', 'Workshops & Short Courses']"
              :key="s"
              @click="handleServiceSelection(s)"
              type="button"
              class="service-card edu-card-interactive !p-6 rounded-2xl text-left group flex items-center justify-between"
            >
              <div>
                <span class="block text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">
                  Service
                </span>
                <span class="font-serif text-xl md:text-2xl text-[var(--color-secondary)]">
                  {{ s }}
                </span>
              </div>

              <div class="w-12 h-12 rounded-full border border-[var(--color-border-subtle)] flex items-center justify-center transition-all duration-500 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)]/5">
                <i class="fas fa-arrow-right text-[var(--color-primary)] group-hover:translate-x-1 transition-transform"></i>
              </div>
            </button>
          </div>
        </div>

        <!-- STEP 2 -->
        <div v-if="step === 2" class="step-container">
          <button
            @click="prevStep"
            type="button"
            class="text-xs uppercase tracking-widest font-bold text-[var(--color-text-muted)] mb-8 hover:text-[var(--color-primary)] transition-colors"
          >
            <i class="fas fa-chevron-left mr-2"></i> Change Service
          </button>

          <div class="mb-8">
            <span class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold block mb-3">
              Selected Service
            </span>
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary)]/8 border border-[var(--color-primary)]/15">
              <span class="w-2 h-2 rounded-full bg-[var(--color-primary)]"></span>
              <span class="text-sm font-medium text-[var(--color-secondary)]">{{ formData.service }}</span>
            </div>
          </div>

          <template v-if="formData.service === 'Tutoring'">
            <div class="form-block mb-8">
              <label class="input-label">Level of Study</label>
              <select v-model="formData.level" class="input-field select-custom">
                <option value="" disabled>Select Level</option>

                <optgroup label="University">
                  <option v-for="n in 4" :key="n" :value="`University Year ${n}`">
                    University Year {{ n }}
                  </option>
                  <option value="Postgraduate">Postgraduate</option>
                </optgroup>

                <optgroup label="Secondary School">
                  <option v-for="n in [8, 9, 10, 11, 12]" :key="n" :value="`Grade ${n}`">
                    Grade {{ n }}
                  </option>
                </optgroup>

                <optgroup label="Primary School">
                  <option v-for="n in [4, 5, 6, 7]" :key="n" :value="`Grade ${n}`">
                    Grade {{ n }}
                  </option>
                </optgroup>
              </select>
            </div>

            <div class="form-block mb-8">
              <label class="input-label">Subject or Module</label>
              <input
                type="text"
                v-model.trim="formData.subject"
                placeholder="e.g. Mathematics, Microbiology, Accounting"
                class="input-field"
              />
            </div>
          </template>

          <template v-else-if="formData.service === 'Academic Support'">
            <div class="form-block mb-8">
              <label class="input-label">Type of Support Needed</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  v-for="opt in ['Proofreading', 'Editing', 'Formatting', 'Referencing', 'Research Guidance']"
                  :key="opt"
                  type="button"
                  @click="formData.subService = opt"
                  :class="pillClass(formData.subService === opt)"
                >
                  {{ opt }}
                </button>
              </div>
            </div>

            <div class="form-block mb-8">
              <label class="input-label">Field of Study</label>
              <input
                type="text"
                v-model.trim="formData.subject"
                placeholder="e.g. Health Sciences, Education, Commerce"
                class="input-field"
              />
            </div>
          </template>

          <template v-else>
            <div class="form-block mb-8">
              <label class="input-label">Workshop Interest</label>
              <p class="text-sm text-[var(--color-text-muted)] mb-4">
                Topics can include Academic Writing, Research Methods, Study Skills, tutoring support, and student development.
              </p>

              <textarea
                v-model.trim="formData.notes"
                placeholder="Tell us which seminar, workshop, or training support you are interested in"
                class="textarea-field"
              ></textarea>
            </div>
          </template>

          <button
            @click="nextStep"
            type="button"
            :disabled="!isStep2Valid"
            class="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            Continue to Delivery
          </button>
        </div>

        <!-- STEP 3 -->
        <div v-if="step === 3" class="step-container">
          <button
            @click="prevStep"
            type="button"
            class="text-xs uppercase tracking-widest font-bold text-[var(--color-text-muted)] mb-8 hover:text-[var(--color-primary)] transition-colors"
          >
            <i class="fas fa-chevron-left mr-2"></i> Back
          </button>

          <div class="grid gap-8">
            <div class="form-block">
              <h2 class="font-serif text-3xl text-[var(--color-secondary)] mb-6">
                Method of <span class="italic">Delivery</span>
              </h2>

              <div class="grid grid-cols-2 gap-4">
                <button type="button" @click="formData.mode = 'Online'" :class="modeBtnClass('Online')">
                  <i class="fas fa-laptop mr-2"></i> Online
                </button>

                <button type="button" @click="formData.mode = 'Face-to-Face'" :class="modeBtnClass('Face-to-Face')">
                  <i class="fas fa-handshake mr-2"></i> Face-to-Face
                </button>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div class="form-block">
                <label class="input-label">Preferred Date</label>
                <input
                  type="date"
                  v-model="formData.preferredDate"
                  :min="minDate"
                  class="input-field"
                />
                <p class="field-hint">Past dates are blocked.</p>
              </div>

              <div class="form-block">
                <label class="input-label">Preferred Time</label>
                <input
                  type="time"
                  v-model="formData.preferredTime"
                  :min="minAllowedTime"
                  class="input-field"
                />
                <p class="field-hint">
                  {{ isTodaySelected ? 'Past times for today are blocked.' : 'Choose your preferred time.' }}
                </p>
              </div>
            </div>

            <div class="form-block">
              <h2 class="font-serif text-3xl text-[var(--color-secondary)] mb-6">
                Your <span class="italic">Information</span>
              </h2>

              <div class="space-y-5">
                <div>
                  <label class="input-label">Full Name</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    v-model.trim="formData.name"
                    class="input-field"
                    autocomplete="name"
                  />
                </div>

                <div class="grid md:grid-cols-2 gap-5">
                  <div>
                    <label class="input-label">Email Address</label>
                    <input
                      type="email"
                      placeholder="Email Address"
                      v-model.trim="formData.email"
                      class="input-field"
                      autocomplete="email"
                    />
                    <p v-if="formData.email && !isValidEmail(formData.email)" class="field-error">
                      Enter a valid email address.
                    </p>
                  </div>

                  <div>
                    <label class="input-label">WhatsApp Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. +264811234567 or 0811234567"
                      v-model.trim="formData.phone"
                      class="input-field"
                      inputmode="tel"
                      autocomplete="tel"
                    />
                    <p v-if="formData.phone && !isValidPhone(formData.phone)" class="field-error">
                      Enter a valid phone number.
                    </p>
                    <p v-else class="field-hint">
                      Accepts +264…, 264…, or local 08… style numbers.
                    </p>
                  </div>
                </div>

                <div>
                  <label class="input-label">Additional Notes</label>
                  <textarea
                    v-model.trim="formData.notes"
                    placeholder="Any extra detail that will help EduPro assist you faster"
                    class="textarea-field"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          <button
            @click="nextStep"
            type="button"
            :disabled="!isStep3Valid"
            class="btn-primary w-full justify-center mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            Finalize Inquiry
          </button>
        </div>

        <!-- STEP 4 -->
        <div v-if="step === 4" class="step-container text-center">
          <div class="w-20 h-20 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center text-3xl mx-auto mb-8 summary-icon">
            <i class="fab fa-whatsapp"></i>
          </div>

          <h2 class="font-serif text-4xl text-[var(--color-secondary)] mb-4">
            Ready to Connect
          </h2>

          <p class="text-[var(--color-text-muted)] mb-10 leading-relaxed max-w-xl mx-auto">
            Your inquiry is prepared. We’ll continue on WhatsApp for quick confirmation and follow-up.
          </p>

          <div class="summary-card bg-[var(--color-bg-canvas)] p-8 rounded-3xl text-left mb-8 border border-[var(--color-border-subtle)]">
            <div class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Service</span>
              <b class="text-[var(--color-secondary)] text-right">
                {{ formData.service }}<span v-if="formData.subService"> · {{ formData.subService }}</span>
              </b>
            </div>

            <div v-if="formData.level" class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Level</span>
              <b class="text-[var(--color-secondary)] text-right">{{ formData.level }}</b>
            </div>

            <div class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Subject / Area</span>
              <b class="text-[var(--color-secondary)] text-right">{{ formData.subject || 'Not specified' }}</b>
            </div>

            <div class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Mode</span>
              <b class="text-[var(--color-secondary)] text-right">{{ formData.mode }}</b>
            </div>

            <div class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Preferred Date / Time</span>
              <b class="text-[var(--color-secondary)] text-right">{{ preferredDateTimeLabel }}</b>
            </div>

            <div class="summary-row flex justify-between items-start gap-4 text-sm mb-4">
              <span class="text-[var(--color-text-muted)]">Client</span>
              <b class="text-[var(--color-secondary)] text-right">{{ formData.name }}</b>
            </div>

            <div class="summary-row flex justify-between items-start gap-4 text-sm">
              <span class="text-[var(--color-text-muted)]">Contact</span>
              <b class="text-[var(--color-secondary)] text-right">{{ formData.phone }}</b>
            </div>
          </div>

          <div class="message-preview text-left rounded-3xl border border-[var(--color-border-subtle)] bg-white p-6 mb-8">
            <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-4">
              WhatsApp Prefill Preview
            </p>
            <pre class="whitespace-pre-wrap break-words text-sm leading-7 text-[var(--color-text-muted)] font-sans">{{ whatsappMessage }}</pre>
          </div>

          <button
            @click="sendToWhatsApp"
            type="button"
            class="btn-primary w-full justify-center !bg-[#25D366] hover:!bg-[#1fa855]"
          >
            <i class="fab fa-whatsapp mr-2"></i> Continue on WhatsApp
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, nextTick } from 'vue';
import { gsap } from 'gsap';
import { useHead } from '@unhead/vue';

useHead({
  title: 'Book EduPro Services',
  meta: [
    {
      name: 'description',
      content: 'Book EduPro services and continue your inquiry on WhatsApp.'
    }
  ]
});

const EDUPRO_WHATSAPP_NUMBER = '264814489950';

const shellRef = ref(null);
const step = ref(1);

const formData = reactive({
  service: '',
  subService: '',
  level: '',
  subject: '',
  mode: 'Online',
  preferredDate: '',
  preferredTime: '',
  name: '',
  email: '',
  phone: '',
  notes: ''
});

const now = ref(new Date());

const pad = (value) => String(value).padStart(2, '0');

const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
};

const getLocalTimeString = (date = new Date()) => {
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${hours}:${minutes}`;
};

const minDate = computed(() => getLocalDateString(now.value));
const isTodaySelected = computed(() => formData.preferredDate === minDate.value);
const minAllowedTime = computed(() => (isTodaySelected.value ? getLocalTimeString(now.value) : ''));

const preferredDateTimeLabel = computed(() => {
  if (formData.preferredDate && formData.preferredTime) {
    return `${formData.preferredDate} at ${formData.preferredTime}`;
  }
  if (formData.preferredDate) return formData.preferredDate;
  if (formData.preferredTime) return formData.preferredTime;
  return 'Not specified';
});

const normalizeDigits = (value = '') => value.replace(/[^\d]/g, '');

const isValidPhone = (value = '') => {
  const digits = normalizeDigits(value);

  if (!digits) return false;

  const namibiaLocal = /^0\d{8,9}$/.test(digits);
  const namibiaIntl = /^264\d{8,9}$/.test(digits);
  const international = /^\d{10,15}$/.test(digits);

  return namibiaLocal || namibiaIntl || international;
};

const isValidEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const isPreferredTimeValid = computed(() => {
  if (!formData.preferredDate || !formData.preferredTime) return true;
  if (!isTodaySelected.value) return true;
  return formData.preferredTime >= minAllowedTime.value;
});

const isStep2Valid = computed(() => {
  if (formData.service === 'Tutoring') return Boolean(formData.level && formData.subject);
  if (formData.service === 'Academic Support') return Boolean(formData.subService && formData.subject);
  return true;
});

const isStep3Valid = computed(() => {
  return Boolean(
    formData.name &&
      isValidEmail(formData.email) &&
      isValidPhone(formData.phone) &&
      isPreferredTimeValid.value
  );
});

const whatsappMessage = computed(() => {
  const lines = [
    'Hello EduPro,',
    '',
    `My name is ${formData.name}.`,
    `I need ${formData.service}${formData.subService ? ` (${formData.subService})` : ''}.`,
    `My level is ${formData.level || 'Not specified'}.`,
    `The subject/area is ${formData.subject || formData.notes || 'Not specified'}.`,
    `My preferred date/time is ${preferredDateTimeLabel.value}.`,
    '',
    '*Inquiry Details*',
    `• Service: ${formData.service}${formData.subService ? ` (${formData.subService})` : ''}`,
    `• Level: ${formData.level || 'Not specified'}`,
    `• Subject/Area: ${formData.subject || 'Not specified'}`,
    `• Mode: ${formData.mode}`,
    `• Preferred date: ${formData.preferredDate || 'Not specified'}`,
    `• Preferred time: ${formData.preferredTime || 'Not specified'}`,
    `• Full name: ${formData.name}`,
    `• Email: ${formData.email}`,
    `• Contact number: ${formData.phone}`,
    `• Additional notes: ${formData.notes || 'None'}`
  ];

  lines.push('', 'Please assist me.');

  return lines.join('\n');
});

const animateStepIn = async () => {
  await nextTick();

  gsap.fromTo(
    '.step-container',
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
  );

  gsap.fromTo(
    '.form-block, .service-card, .summary-row, .summary-icon, .message-preview',
    { y: 18, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.55,
      stagger: 0.06,
      ease: 'power3.out',
      delay: 0.08
    }
  );
};

const handleServiceSelection = (s) => {
  formData.service = s;
  formData.level = '';
  formData.subject = '';
  formData.subService = '';
  nextStep();
};

const nextStep = () => {
  gsap.to('.step-container', {
    x: -18,
    opacity: 0,
    duration: 0.22,
    ease: 'power2.in',
    onComplete: () => {
      step.value++;
    }
  });
};

const prevStep = () => {
  gsap.to('.step-container', {
    x: 18,
    opacity: 0,
    duration: 0.22,
    ease: 'power2.in',
    onComplete: () => {
      step.value--;
    }
  });
};

const modeBtnClass = (mode) => [
  'flex items-center justify-center py-4 rounded-2xl border transition-all font-bold text-xs uppercase tracking-widest',
  formData.mode === mode
    ? 'bg-[var(--color-secondary)] text-white border-[var(--color-secondary)] shadow-[0_20px_40px_-20px_rgba(13,27,42,0.35)]'
    : 'bg-white text-[var(--color-text-muted)] border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]'
];

const pillClass = (active) => [
  'py-4 px-4 rounded-2xl border text-sm transition-all font-medium',
  active
    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-[0_20px_40px_-20px_rgba(142,110,78,0.45)]'
    : 'bg-[var(--color-bg-canvas)] text-[var(--color-text-muted)] border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] hover:text-[var(--color-secondary)]'
];

const sendToWhatsApp = () => {
  const message = encodeURIComponent(whatsappMessage.value);
  window.open(`https://wa.me/${EDUPRO_WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
};

watch(step, () => {
  animateStepIn();
});

watch(
  () => formData.preferredDate,
  () => {
    now.value = new Date();

    if (formData.preferredDate && formData.preferredDate < minDate.value) {
      formData.preferredDate = minDate.value;
    }

    if (isTodaySelected.value && formData.preferredTime && formData.preferredTime < minAllowedTime.value) {
      formData.preferredTime = '';
    }
  }
);

watch(
  () => formData.preferredTime,
  () => {
    now.value = new Date();

    if (isTodaySelected.value && formData.preferredTime && formData.preferredTime < minAllowedTime.value) {
      formData.preferredTime = '';
    }
  }
);

onMounted(() => {
  animateStepIn();

  gsap.fromTo(
    shellRef.value,
    { y: 30, opacity: 0, scale: 0.985 },
    { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
  );

  setInterval(() => {
    now.value = new Date();
  }, 30000);
});
</script>

<style scoped>
.shadow-premium {
  box-shadow:
    0 50px 100px -20px rgba(11, 15, 20, 0.1),
    0 30px 60px -30px rgba(0, 0, 0, 0.15);
}

.field-hint {
  margin-top: 0.5rem;
  margin-left: 0.25rem;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.field-error {
  margin-top: 0.5rem;
  margin-left: 0.25rem;
  font-size: 0.75rem;
  color: #b42318;
  font-weight: 600;
}

.message-preview pre {
  margin: 0;
}

.summary-card,
.message-preview {
  box-shadow: 0 20px 60px -40px rgba(13, 27, 42, 0.2);
}
</style>