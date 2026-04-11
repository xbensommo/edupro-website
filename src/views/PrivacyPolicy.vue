<template>
  <section class="relative py-24 bg-[var(--color-bg-canvas)] min-h-screen overflow-hidden">
    
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-30"></div>
    <div class="absolute -top-24 -right-24 w-96 h-96 border border-[var(--color-primary)] opacity-[0.03] rounded-full pointer-events-none"></div>

    <div class="container-edu relative z-10">
      <div class="max-w-4xl mx-auto">
        
        <header class="mb-20 text-center" data-aos="fade-up">
          <span class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4">
            Legal Transparency
          </span>
          <h1 class="font-serif text-5xl md:text-7xl text-[var(--color-secondary)] mb-6">
            Privacy <span class="italic text-[var(--color-primary)]">Policy</span>
          </h1>
          <div class="w-20 h-[1px] bg-[var(--color-primary)] mx-auto mb-8"></div>
          <p class="text-sm text-[var(--color-text-muted)] font-light uppercase tracking-widest">
            Last Updated: April 2024
          </p>
        </header>

        <div class="space-y-16">
          
          <section v-for="(item, index) in policySections" 
                   :key="index" 
                   data-aos="fade-up" 
                   :data-aos-delay="index * 50"
                   class="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[var(--color-border-subtle)] pb-16 last:border-0">
            
            <div class="md:col-span-4">
              <h2 class="font-serif text-2xl text-[var(--color-secondary)] sticky top-32">
                <span class="text-[var(--color-primary)] mr-2 text-sm italic font-sans font-bold">{{ String(index + 1).padStart(2, '0') }}.</span>
                {{ item.title }}
              </h2>
            </div>

            <div class="md:col-span-8">
              <p class="text-[var(--color-text-muted)] leading-relaxed font-light mb-6">
                {{ item.intro }}
              </p>
              
              <ul v-if="item.list" class="space-y-4">
                <li v-for="point in item.list" :key="point" class="flex items-start gap-4 group">
                  <span class="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] opacity-40 group-hover:opacity-100 transition-opacity"></span>
                  <span class="text-sm text-[var(--color-secondary)] font-medium tracking-tight">
                    {{ point }}
                  </span>
                </li>
              </ul>

              <p v-if="item.footer" class="mt-6 text-sm italic text-[var(--color-text-muted)]">
                {{ item.footer }}
              </p>
            </div>
          </section>

        </div>

        <div class="mt-20 p-12 rounded-[2rem] bg-white border border-[var(--color-border-subtle)] text-center shadow-sm" data-aos="zoom-in">
          <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-4">Privacy Questions?</h3>
          <p class="text-[var(--color-text-muted)] font-light mb-8 max-w-md mx-auto">
            If you have any concerns regarding how we handle your academic data, please reach out to our compliance team.
          </p>
          <a href="mailto:info@eduprolic.com" class="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--color-primary)] hover:underline decoration-offset-4">
            info@eduprolic.com
          </a>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const policySections = [
  {
    title: "Data Collection",
    intro: "In our pursuit of academic excellence, we collect specific information necessary to provide professional services:",
    list: [
      "Contact identification (Full name, email, phone)",
      "Academic manuscripts and draft documents",
      "Billing information via secure gateways",
      "Digital footprint and usage cookies"
    ]
  },
  {
    title: "Data Usage",
    intro: "Your information is treated with the highest level of academic confidentiality, used exclusively to:",
    list: [
      "Facilitate tutoring and editing sessions",
      "Securely process financial transactions",
      "Refine and personalize your learning experience",
      "Maintain compliance with South African & International Law"
    ]
  },
  {
    title: "Data Protection",
    intro: "We employ banking-grade security measures to safeguard your intellectual property:",
    list: [
      "End-to-end SSL encryption for file uploads",
      "Encrypted cloud infrastructure (AWS)",
      "Strict internal confidentiality protocols",
      "Bi-annual security infrastructure audits"
    ]
  },
  {
    title: "User Rights",
    intro: "You retain full ownership and control over your personal data including the right to:",
    list: [
      "Request a full audit of your personal data",
      "Amend or correct existing records",
      "Withdraw service consent at any time",
      "Request permanent deletion of academic drafts"
    ]
  },
  {
    title: "Third-Party Sharing",
    intro: "We maintain a strict 'No Sale' policy. Data is only shared with essential partners:",
    list: [
      "Payment Gateways (PayFast, PayPal)",
      "Senior Academic Consultants (subject to NDA)",
      "Authorized legal bodies (upon subpoena)"
    ]
  },
  {
    title: "Policy Updates",
    intro: "EduPro reserves the right to refine this policy to reflect new legal standards.",
    footer: "Changes will be notified via email 30 days prior to implementation. Your continued partnership constitutes acceptance."
  }
]

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-quad'
  })
})
</script>