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
            <span class="font-serif text-xl tracking-widest uppercase">Leanrning &amp; Innovation <br/> Center</span>
          </div>
          
          <h3 class="hero-statement !text-4xl text-white mb-6">
            Trusted academic <span class="text-[var(--color-primary)]">support</span>
          </h3>
          <p class="text-slate-400 max-w-md leading-relaxed">
            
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
        <div class="flex items-center gap-6">
          <p class="text-xs text-slate-500 font-display uppercase tracking-widest">© {{ new Date().getFullYear() }} EduProlic</p>
          <div class="h-4 w-[1px] bg-slate-800"></div>
          <a href="#" class="text-[10px] text-slate-500 hover:text-[var(--color-primary)] transition-colors">Privacy Policy</a>
        </div>

        <div class="flex gap-4">
          <div v-for="i in 3" :key="i" class="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-[var(--color-primary)] transition-colors cursor-pointer">
            <i :class="['fa-brands', i==1 ? 'fa-facebook-f' : i==2 ? 'fa-linkedin-in' : 'fa-whatsapp']" class="text-xs"></i>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const footerLinks = [
  {
    title: 'Hub',
    links: [
      { text: 'Our Legacy', url: '/our-legacy' },
      { text: 'Merchandise', url: '/products' },
    ]
  },
  {
    title: 'Support',
    links: [
      { text: 'Common Inquiries', url: '/inquiries' },
      { text: 'Enrollment', url: '/connect' },
      { text: 'Terms of Study', url: '/terms' },
    ]
  }
];
</script>