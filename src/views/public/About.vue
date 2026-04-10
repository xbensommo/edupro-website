<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] selection:bg-[var(--color-primary)]/20 overflow-x-hidden">
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
      <div class="container-edu">
        <div class="flex flex-col lg:flex-row gap-16 items-center">
          <div class="w-full lg:w-1/2 relative flex justify-center order-2 lg:order-1">
            <div class="relative w-full max-w-[500px] aspect-[4/5]">
              <div class="absolute -top-10 -left-10 w-64 h-64 border border-[var(--color-primary)] rounded-full opacity-10 animate-spin-slow"></div>

              <div
              class="js-parallax-card relative z-10 w-full h-full overflow-hidden rounded-2xl flex items-center justify-center shadow-premium bg-cover bg-center bg-no-repeat"
              :style="{ backgroundImage: `url(${bgImage})` }"
              >
              <div class="absolute inset-0 bg-black/35"></div>

              <div class="relative text-center px-10 bg-transparent">
                <div class="w-24 h-24 rounded-full bg-white/10 mx-auto mb-6 flex items-center justify-center">
                  <span class="font-serif text-4xl text-[var(--color-primary)] italic">EP</span>
                </div>

                <p class="text-[10px] uppercase tracking-[0.45em] text-[var(--color-primary)] font-bold mb-3">
                  EduPro
                </p>

                <h2 class="font-serif text-4xl md:text-5xl text-white leading-tight">
                  Learning &amp; <span class="italic text-[var(--color-primary)]">Innovation</span>
                </h2>
              </div>
            </div>

            <div class="absolute -bottom-6 -right-6 bg-white p-8 rounded-2xl shadow-premium border border-[var(--color-border-subtle)] z-20 reveal-item">
              <p class="text-[var(--color-primary)] font-bold text-[10px] tracking-[0.3em] uppercase mb-1">
                Ethical Support
              </p>
              <p class="font-serif text-3xl text-[var(--color-secondary)] italic">
                Student Focused
              </p>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-1/2 order-1 lg:order-2">
          <div class="overflow-hidden mb-6">
            <span class="reveal-item inline-block text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold">
              About EduPro
            </span>
          </div>

          <h1 class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] leading-[0.9] mb-8 reveal-item">
            EduPro Learning <br />
            <span class="italic text-[var(--color-primary)]">and Innovation Center</span>
          </h1>

          <!--  -->

          <div class="grid sm:grid-cols-2 gap-4 mb-10 reveal-item">
            <div class="bg-white rounded-2xl border border-[var(--color-border-subtle)] p-5">
              <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">
                Delivery
              </p>
              <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
                Support may be offered online, face-to-face, or both depending on the service and location.
              </p>
            </div>

            <div class="bg-white rounded-2xl border border-[var(--color-border-subtle)] p-5">
              <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">
                Booking Flow
              </p>
              <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
                Bookings and inquiries begin on the website and continue on WhatsApp for quick confirmation and follow-up.
              </p>
            </div>
          </div>

          <div class="flex flex-wrap gap-4 reveal-item">
            <a
            href="mailto:info@eduprolic.com"
            class="flex items-center gap-3 bg-[var(--color-secondary)] text-white px-8 py-3 rounded-full hover:bg-[var(--color-primary)] transition-all"
            >
            <i class="fas fa-envelope text-xs"></i>
            info@eduprolic.com
          </a>

          <RouterLink
          to="/services"
          class="group flex items-center gap-3 bg-white px-6 py-3 rounded-full border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] transition-all"
          >
          <i class="fas fa-arrow-right text-[var(--color-secondary)] group-hover:text-[var(--color-primary)]"></i>
          <span class="text-xs uppercase tracking-widest font-bold">View Services</span>
        </RouterLink>
      </div>
    </div>
  </div>
</div>
</section>

<section class="py-24 bg-white border-y border-[var(--color-border-subtle)]">
  <div class="container-edu">
    <div class="mb-20 max-w-3xl">
      <h2 class="font-serif text-5xl text-[var(--color-secondary)] mb-4">
        Our <span class="italic">Multidisciplinary Team</span>
      </h2>
      <p class="text-[var(--color-text-muted)] leading-relaxed">
        EduPro is supported by a dedicated multidisciplinary team committed to academic excellence,
        student development, and ethical educational support. Our structure allows us to serve
        learners and clients across science, health, commerce, education, and humanities-related fields.
      </p>
    </div>

  <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
  <div
    v-for="(member, index) in teamMembers"
    :key="member.name + member.role"
    class="reveal-scroll group p-8 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] hover:bg-white transition-all duration-500"
    :style="{ transitionDelay: `${index * 120}ms` }"
  >
    <div class="w-14 h-14 rounded-full overflow-hidden bg-[var(--color-secondary)] mb-6">
      <img
        :src="member.image"
        :alt="member.name"
        class="w-full h-full object-cover object-center"
      />
    </div>

    <p class="text-[var(--color-primary)] text-[10px] font-bold uppercase tracking-widest mb-2">
      {{ member.role }}
    </p>

    <h3 class="font-serif text-2xl text-[var(--color-secondary)] leading-tight">
      {{ member.name }}
    </h3>

    <p
      v-if="member.qualification"
      class="text-sm text-[var(--color-secondary)]/80 mt-3 font-medium"
    >
      {{ member.qualification }}
    </p>

    <p class="text-sm text-[var(--color-text-muted)] mt-4 font-light leading-relaxed">
      {{ member.coverage }}
    </p>

    <!-- LinkedIn -->
    <div v-if="member.linkedin" class="mt-5">
      <a
        :href="member.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-4 h-4"
        >
          <path
            d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.03 2.03 0 0 0 3.2 5.03c0 1.1.9 2.03 2.02 2.03h.03a2.03 2.03 0 1 0 0-4.06ZM20.8 12.84c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.1-3.38 1.87V8.5H9.72c.04.75 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.67.88-1.37 1.9-1.37 1.34 0 1.88 1.03 1.88 2.53V20H20.8v-7.16Z"
          />
        </svg>
        <span>LinkedIn Profile</span>
      </a>
    </div>

    <!-- Certifications -->
    <div v-if="member.certifications?.length" class="mt-5">
      <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)] font-bold mb-3">
        Certifications
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="cert in member.certifications"
          :key="cert"
          class="px-3 py-1 rounded-full text-xs border border-[var(--color-border-subtle)] text-[var(--color-secondary)] bg-white/60"
        >
          {{ cert }}
        </span>
      </div>
    </div>

    <!-- Professional / Memberships -->
    <div v-if="member.professional?.length" class="mt-5">
      <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)] font-bold mb-3">
        Professional
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="item in member.professional"
          :key="item"
          class="px-3 py-1 rounded-full text-xs border border-[var(--color-border-subtle)] text-[var(--color-secondary)] bg-[var(--color-bg-canvas)]"
        >
          {{ item }}
        </span>
      </div>
    </div>
  </div>
</div>
</div>
</section>

<section class="py-32 bg-[var(--color-bg-canvas)]">
  <div class="container-edu">
    <div class="grid lg:grid-cols-12 gap-20 items-start">
      <div class="lg:col-span-5">
        <div class="sticky top-32">
          <span class="text-[var(--color-primary)] font-bold text-[10px] uppercase tracking-[0.5em] block mb-4">
            How EduPro Works
          </span>

          <h2 class="font-serif text-5xl md:text-6xl text-[var(--color-secondary)] leading-tight">
            Built on <span class="italic">ethics</span>, quality, and real support.
          </h2>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-8">
        <div class="reveal-scroll p-10 bg-white border border-[var(--color-border-subtle)] rounded-2xl">
          <h4 class="font-serif text-2xl text-[var(--color-secondary)] mb-5">What EduPro Offers</h4>

          <div class="grid sm:grid-cols-2 gap-5 text-sm text-[var(--color-text-muted)]">
            <div>
              <p class="font-bold text-[var(--color-secondary)] mb-2">Tutoring</p>
              <p>Grade 6–12 tutoring, tertiary tutoring, exam preparation, holiday classes, and subject support.</p>
            </div>

            <div>
              <p class="font-bold text-[var(--color-secondary)] mb-2">Academic Support</p>
              <p>Proofreading, editing, formatting, referencing support, research guidance, academic coaching, and quality review.</p>
            </div>

            <div>
              <p class="font-bold text-[var(--color-secondary)] mb-2">Workshops & Short Courses</p>
              <p>Academic writing, research methods, study skills, seminars, subject-based training, and student development sessions.</p>
            </div>

            <div>
              <p class="font-bold text-[var(--color-secondary)] mb-2">Merchandise</p>
              <p>EduPro branded T-shirts and hoodies are available on order through WhatsApp.</p>
            </div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <div class="p-10 bg-white border border-[var(--color-border-subtle)] rounded-2xl reveal-scroll">
            <div class="w-12 h-12 bg-[var(--color-primary)] rounded-full flex items-center justify-center mb-6">
              <i class="fas fa-shield-alt text-white"></i>
            </div>

            <h5 class="font-serif text-xl mb-3 text-[var(--color-secondary)]">Academic Integrity</h5>

            <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
              EduPro provides tutoring, editing, coaching, and academic support services.
              We do not complete graded assignments or examinations on behalf of students.
            </p>
          </div>

          <div class="p-10 bg-[var(--color-secondary)] text-white rounded-2xl reveal-scroll shadow-premium">
            <div class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
              <i class="fas fa-check-circle text-[var(--color-primary)]"></i>
            </div>

            <h5 class="font-serif text-xl mb-3">Quality Assurance</h5>

            <p class="text-sm text-white/75 leading-relaxed">
              EduPro follows current academic standards, applies careful review processes,
              and uses appropriate tools to support plagiarism checks and AI-content screening where necessary.
            </p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <div class="reveal-scroll p-10 bg-white border border-[var(--color-border-subtle)] rounded-2xl">
            <h5 class="font-serif text-xl mb-3 text-[var(--color-secondary)]">Turnaround</h5>
            <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Standard turnaround is usually 1 to 2 weeks, depending on the type of service,
              the scope of work, and the client’s deadline. Urgent requests may be considered depending on availability.
            </p>
          </div>

          <div class="reveal-scroll p-10 bg-white border border-[var(--color-border-subtle)] rounded-2xl">
            <h5 class="font-serif text-xl mb-3 text-[var(--color-secondary)]">Payment Terms</h5>
            <p class="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Once a quotation has been issued and accepted, at least 50% payment is required before work begins.
              The remaining balance must be settled before final completion or delivery.
            </p>
          </div>
        </div>

        <p class="reveal-scroll text-[var(--color-text-muted)] italic border-l-2 border-[var(--color-primary)] pl-8 py-4">
          Additional work can be accepted on request, subject to consultant availability and internal quality review.
        </p>
      </div>
    </div>
  </div>
</section>
</div>
</template>

<script setup>
  import { onMounted } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { useHead } from '@unhead/vue';
  import { teamMembers } from '@/data/teamMembers'
  import bgImage from '@/assets/bg.png'


  useHead({
    title: 'About EduPro | EduPro Learning and Innovation Center',
    meta: [
      {
        name: 'description',
        content:
        'Learn about EduPro Learning and Innovation Center, our multidisciplinary academic support team, ethical approach, quality assurance, and student-focused services.'
      }
    ]
  });

  gsap.registerPlugin(ScrollTrigger);

  onMounted(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'expo.out', duration: 1.2 }
    });

    tl.from('.reveal-item', { y: 40, opacity: 0, stagger: 0.12 }, 0.3);

    gsap.utils.toArray('.reveal-scroll').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        y: 40,
        opacity: 0,
        duration: 1
      });
    });

    gsap.to('.js-parallax-card', {
      scrollTrigger: {
        trigger: '.js-parallax-card',
        start: 'top bottom',
        scrub: true
      },
      y: -50,
      ease: 'none'
    });
  });
</script>

<style scoped>
  .animate-spin-slow {
    animation: spin 20s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }

    to {
      transform: rotate(360deg);
    }
  }

  .shadow-premium {
    box-shadow:
    0 50px 100px -20px rgba(11, 15, 20, 0.1),
    0 30px 60px -30px rgba(0, 0, 0, 0.15);
  }
</style>