<template>
  <footer class="relative overflow-hidden bg-[var(--color-secondary)] text-white pt-24 pb-12 px-6">
    <div class="absolute inset-0 opacity-[0.05] pointer-events-none" 
         style="background-image: radial-gradient(var(--color-primary) 1px, transparent 1px); background-size: 40px 40px;"></div>

    <div class="relative container-edu">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 pb-20 border-b border-white/10">
        
        <div>
          <div class="mb-8 flex items-center gap-4">
            <img src="@/assets/logo.png" class="h-16 brightness-0 invert" alt="EduProlic" />
            <div class="h-10 w-[1px] bg-[var(--color-primary)]"></div>
            <span class="font-serif text-xl tracking-widest uppercase leading-tight">
              Learning &amp; <br/> Innovation Center
            </span>
          </div>
          
          <h3 class="font-serif text-4xl text-white mb-6">
            Trusted academic <span class="italic text-[var(--color-primary)]">support.</span>
          </h3>
          <p class="text-slate-400 max-w-md font-light leading-relaxed">
            Elevating academic standards through professional tutoring, editing, and research guidance.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-10">
          <div v-for="section in footerLinks" :key="section.title">
            <h4 class="text-[var(--color-primary)] uppercase text-[10px] tracking-[0.3em] font-bold mb-6">
              {{ section.title }}
            </h4>
            <ul class="space-y-4">
              <li v-for="link in section.links" :key="link.text">
                <router-link :to="link.url" class="text-slate-300 hover:text-white transition-colors text-sm font-light">
                  {{ link.text }}
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div class="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <p class="text-[10px] text-slate-500 uppercase tracking-widest">
            © {{ new Date().getFullYear() }} EduPro Learning and Innovation Center
          </p>
          <div class="hidden md:block h-4 w-[1px] bg-slate-800"></div>
          
          <a href="https://www.totisoft.com" 
             target="_blank" 
             class="group flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-white transition-colors uppercase tracking-widest">
            Website designed with 
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-red-500 fill-current group-hover:scale-125 transition-transform" viewBox="0 0 20 20">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
            by <span class="font-bold border-b border-transparent group-hover:border-white transition-all">Totisoft CC</span>
          </a>
        </div>

        <div class="flex gap-4">
          <a v-for="social in socialLinks" 
             :key="social.icon" 
             :href="social.url"
             target="_blank"
             class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all duration-300">
            <i :class="['fa-brands', social.icon]" class="text-sm"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const footerLinks = [
  {
    title: 'Hub',
    links: [
      { text: 'Our Legacy', url: '/our-legacy' },
      { text: 'Merchandise', url: '/products' },
      { text: 'Other Services', url: '/services' },
      { text: 'Vacancies', url: '/vacancies'},
    ]
  },
  
  {
    title: 'Legal',
    links: [
      { text: 'Privacy Policy', url: '/privacy-policy' },
      { text: 'Terms of Service', url: '/privacy-policy' },
    ]
  }
];

const socialLinks = [
  { icon: 'fa-facebook-f', url: 'https://www.facebook.com/share/1Gzn4Qmegu/' },
  { icon: 'fa-linkedin-in', url: 'https://www.linkedin.com/in/felicitas-fwanyanga-875272158?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
  { icon: 'fa-instagram', url: 'https://www.instagram.com/edupro_lic?utm_source=qr&igsh=N2s2YWQxcGh3deA4' },
  { icon: 'fa-tiktok', url: 'https://www.tiktok.com/@edupro.learning.a?_r=1&_t=ZS-95PwtrrOUey' },
  { icon: 'fa-whatsapp', url: 'https://wa.me/264814489950' }
];
</script>