<template>
  <div>
    <RouterView />
    <Toaster position="top-center" richColors />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import { Toaster, toast } from 'vue-sonner';
import 'vue-sonner/style.css'
</script>
