<template>
    <!-- Hero Section -->
    <div class="relative h-screen parallax overflow-hidden">
        <!-- ... (keep the original SVG background) -->
        <img class="absolute w-full h-full" src="../assets/2.jpg" />
        <div class="hero-overlay absolute inset-0"></div>

        <div class="container mx-auto px-4 relative z-1 h-full flex items-center">
            <div class="hero-content max-w-3xl text-white">
                <h1 class="playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                    Empowering Academic Success
                </h1>
                <p class="lora text-lg md:text-xl mb-8 opacity-90">
                    Upload your assignments, get expert support, and achieve academic excellence with our elite
                    consultants.
                </p>
                <router-link to="/new/signup" class="cta-button text-white font-medium py-3 px-8 rounded-full text-lg focus:outline-none">
                    Upload your work
                </router-link>
            </div>
        </div>
</template>

<script setup>
    import {RouterLink } from 'vue-router'
</script>