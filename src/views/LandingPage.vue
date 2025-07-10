<template>
    <div>
        <NavBar />
        <div class="relative h-screen parallax-container overflow-hidden">
            <img class="absolute w-full h-full object-cover parallax-background" src="../assets/2.png" alt="Hero Background"/>
            <div class="hero-overlay absolute inset-0 bg-black opacity-60"></div>

            <div class="container mx-auto px-4 relative z-10 h-full flex items-center justify-center text-center">
                <div class="hero-content max-w-4xl text-white transform translate-y-0 opacity-100 transition-transform transition-opacity duration-700 ease-out"
                     :class="{ 'animate-hero-content': true }">
                    <h1 class="playfair text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                        Empowering Academic Success
                    </h1>
                    <p class="lora text-lg md:text-xl lg:text-2xl mb-10 opacity-95 drop-shadow">
                        Upload your assignments, get expert support, and achieve academic excellence with our elite
                        consultants.
                    </p>
                    <router-link to="/new/signup"
                                 class="cta-button inline-block text-white font-extrabold py-4 px-12 rounded-full text-xl uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-75">
                        Upload Your Work Now
                    </router-link>
                </div>
            </div>

            <div class="absolute bottom-0 left-0 w-full overflow-hidden" style="height: 70px;">
                <svg class="absolute bottom-0 w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#ffffff" fill-opacity="1"
                        d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
                    </path>
                </svg>
            </div>
        </div>

        <AboutSection />
        <TestmonialSection />
        <Footer />
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router'
import AboutSection from '../components/AboutSection.vue'
import NavBar from '../components/NavBar.vue'
import TestmonialSection from '../components/TestmonialSection.vue'
import Footer from '../components/Footer.vue'

// Reactive state
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const navLinks = ref([
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Consultants', href: '#consultants' },
    { name: 'Contact', href: '#contact' }
]);

const services = ref([
    {
        title: 'Academic Consulting',
        description: 'Get personalized guidance from our expert consultants to improve your academic performance.',
        icon: 'book'
    },
    // ... Add other services
]);

</script>

---

<style scoped>
.parallax-container {
    perspective: 1px;
    transform-style: preserve-3d;
}

.parallax-background {
    transform: translateZ(-1px) scale(2);
    /* Adjust scale for desired effect */
}

/* This targets the hero content for an initial animation */
@keyframes fadeInSlideUp {
    from {
        opacity: 0;
        transform: translateY(50px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-hero-content {
    animation: fadeInSlideUp 1.2s ease-out forwards;
    animation-delay: 0.3s; /* Delay to let background settle */
}

/* Enhancements for the CTA button */
.cta-button {
    transition: all 0.3s ease-in-out;
    /* Use theme colors for gradient */
    background: linear-gradient(to right, var(--color-secondary), var(--color-primary));
}

.cta-button:hover {
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    transform: translateY(-5px) scale(1.02);
}

.cta-button:focus {
    outline: none;
    /* Use theme secondary color for focus ring */
    box-shadow: 0 0 0 4px var(--color-secondary);
}

/* You can remove the commented out section about :root and custom colors now,
   as your @theme block handles the variables directly. */
</style>