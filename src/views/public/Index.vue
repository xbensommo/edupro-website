<template>
	<div>
		<Hero />
		<Service />
		
		<Products />

		<Commitment /> 
	</div>
</template>

<script setup>
	import Hero from './PublicPage.vue'
	import Service from '@/components/ServiceSection.vue'
	import Products from '@/components/ProductView.vue'
	import Commitment from './Reviews.vue'
</script>