<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] selection:bg-[var(--color-primary)]/20 overflow-x-hidden pt-32 pb-24">
    <div class="container-edu">
      <div class="mb-16 max-w-3xl">
        <span
          data-aos="fade-up"
          class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4"
        >
          The Lifestyle Collection
        </span>

        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          class="hero-statement mb-6"
        >
          EduPro <span class="italic text-[var(--color-primary)]">Merchandise</span>.
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          class="text-xl text-[var(--color-text-muted)] font-light max-w-2xl"
        >
          Explore official EduPro merchandise and select exactly what you want before continuing on WhatsApp.
        </p>
      </div>

      <section class="grid xl:grid-cols-[1.15fr_0.85fr] gap-8">
        <div>
          <div data-aos="fade-up" class="flex items-end justify-between gap-6 mb-6">
            <div>
              <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">
                Collection
              </p>
              <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Available merchandise</h2>
            </div>

            <p class="text-sm text-[var(--color-text-muted)] hidden md:block">
              Select items and quantity
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-8">
            <article
              v-for="(item, index) in products"
              :key="item.id"
              data-aos="fade-up"
              :data-aos-delay="index * 100"
              class="edu-card-interactive group flex flex-col p-0 overflow-hidden rounded-2xl bg-white"
            >
              <div class="aspect-square bg-white relative overflow-hidden">
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                <div class="absolute top-4 right-4 bg-[var(--color-secondary)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  N${{ item.price }}
                </div>
              </div>

              <div class="p-8 flex-grow flex flex-col">
                <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-2">
                  {{ item.name }}
                </h3>

                <p class="text-sm text-[var(--color-text-muted)] font-light mb-6">
                  {{ item.description }}
                </p>

                <div class="space-y-5 mt-auto">
                  <div v-if="item.hasSizes">
                    <label class="block text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold mb-3">
                      Size
                    </label>

                    <div class="flex flex-wrap gap-2">
                      <button
                        v-for="size in item.sizes"
                        :key="size"
                        type="button"
                        @click="setSelectedSize(item.id, size)"
                        class="option-chip"
                        :class="selectedSize(item.id) === size ? 'option-chip-active' : ''"
                      >
                        {{ size }}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label class="block text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold mb-3">
                      Quantity
                    </label>

                    <div class="flex items-center justify-between rounded-2xl border border-[var(--color-border-subtle)] px-4 py-3">
                      <button
                        type="button"
                        @click="changeQty(item.id, -1)"
                        class="qty-btn"
                      >
                        -
                      </button>

                      <div class="text-center">
                        <div class="font-serif text-3xl text-[var(--color-secondary)]">
                          {{ selectedQty(item.id) }}
                        </div>
                        <div class="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold">
                          Units
                        </div>
                      </div>

                      <button
                        type="button"
                        @click="changeQty(item.id, 1)"
                        class="qty-btn"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    @click="addToCart(item)"
                    class="btn-primary w-full"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" class="edu-card-interactive rounded-[2rem] bg-white p-6 md:p-8 h-fit xl:sticky xl:top-32">
          <div class="mb-8">
            <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">
              Order Summary
            </p>
            <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Your selection</h2>
            <p class="text-[var(--color-text-muted)] font-light mt-2">
              Review your selected merchandise before continuing on WhatsApp.
            </p>
          </div>

          <div v-if="cart.length" class="space-y-4 mb-8">
            <div
              v-for="item in cart"
              :key="item.signature"
              class="rounded-[1.5rem] border border-[var(--color-border-subtle)] p-5"
            >
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h3 class="font-serif text-2xl text-[var(--color-secondary)]">
                    {{ item.name }}
                  </h3>

                  <div class="flex flex-wrap gap-2 mt-3">
                    <span v-if="item.size" class="tag-chip">{{ item.size }}</span>
                    <span class="tag-chip">Qty: {{ item.quantity }}</span>
                  </div>

                  <div class="flex items-center gap-3 mt-4">
                    <button type="button" @click="updateCartQty(item.signature, -1)" class="qty-mini-btn">-</button>
                    <span class="w-8 text-center font-display font-bold text-[var(--color-secondary)]">
                      {{ item.quantity }}
                    </span>
                    <button type="button" @click="updateCartQty(item.signature, 1)" class="qty-mini-btn">+</button>

                    <button
                      type="button"
                      @click="removeCartItem(item.signature)"
                      class="ml-3 text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div class="text-right">
                  <p class="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold mb-2">
                    Total
                  </p>
                  <p class="font-serif text-2xl text-[var(--color-secondary)]">
                    N${{ item.price * item.quantity }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            v-else
            class="rounded-[1.5rem] border border-dashed border-[var(--color-border-subtle)] p-10 text-center mb-8"
          >
            <p class="font-serif text-2xl text-[var(--color-secondary)] mb-2">No items yet</p>
            <p class="text-[var(--color-text-muted)] font-light">
              Select merchandise and add it to your cart.
            </p>
          </div>

          <div class="space-y-5">
            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-3">
                Full name
              </label>
              <input
                v-model.trim="orderForm.fullName"
                type="text"
                placeholder="Your full name"
                class="input-field"
              />
            </div>

            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-3">
                Contact number
              </label>
              <input
                v-model.trim="orderForm.contactNumber"
                type="text"
                placeholder="+264..."
                class="input-field"
              />
            </div>

            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-3">
                Note
              </label>
              <textarea
                v-model.trim="orderForm.note"
                rows="4"
                placeholder="Optional note..."
                class="textarea-field resize-none"
              ></textarea>
            </div>

            <div class="rounded-[1.5rem] border border-[var(--color-border-subtle)] p-5 bg-[var(--color-bg-canvas)]">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-2">
                    Order total
                  </p>
                  <p class="font-serif text-3xl text-[var(--color-secondary)]">N${{ totalPrice }}</p>
                </div>

                <div class="text-right">
                  <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-2">
                    Items
                  </p>
                  <p class="font-serif text-3xl text-[var(--color-secondary)]">{{ totalItems }}</p>
                </div>
              </div>

              <button
                type="button"
                @click="openWhatsApp"
                :disabled="!canCheckout"
                class="btn-primary w-full mt-6 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Place Order <i class="fa-brands fa-whatsapp ml-3 transition-transform group-hover:-translate-y-1"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import AOS from 'aos'

import 'aos/dist/aos.css'

import {products} from '@/data/products'

const WHATSAPP_NUMBER = '264814489950'

const imgFx = (img) => { return new URL("@/assets/"+img, import.meta.url).href}


const productSelections = reactive(
  products.reduce((acc, product) => {
    acc[product.id] = {
      qty: 1,
      size: product.hasSizes ? product.sizes[0] : ''
    }
    return acc
  }, {})
)

const cart = ref([])
const orderForm = ref({
  fullName: '',
  contactNumber: '',
  note: ''
})

function selectedQty(productId) {
  return productSelections[productId]?.qty || 1
}

function selectedSize(productId) {
  return productSelections[productId]?.size || ''
}

function changeQty(productId, change) {
  const current = productSelections[productId]
  if (!current) return
  current.qty = Math.max(1, current.qty + change)
}

function setSelectedSize(productId, size) {
  const current = productSelections[productId]
  if (!current) return
  current.size = size
}

function buildSignature(product) {
  const selection = productSelections[product.id]
  return [product.id, selection?.size || 'nosize'].join('__')
}

function addToCart(product) {
  const selection = productSelections[product.id]
  const signature = buildSignature(product)
  const existing = cart.value.find(item => item.signature === signature)

  if (existing) {
    existing.quantity += selection.qty
    return
  }

  cart.value.push({
    signature,
    productId: product.id,
    name: product.name,
    price: product.price,
    size: product.hasSizes ? selection.size : '',
    quantity: selection.qty
  })
}

function updateCartQty(signature, change) {
  const item = cart.value.find(entry => entry.signature === signature)
  if (!item) return

  item.quantity += change

  if (item.quantity <= 0) {
    cart.value = cart.value.filter(entry => entry.signature !== signature)
  }
}

function removeCartItem(signature) {
  cart.value = cart.value.filter(entry => entry.signature !== signature)
}

const totalItems = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const canCheckout = computed(() => {
  return cart.value.length > 0 && orderForm.value.fullName && orderForm.value.contactNumber
})

function buildWhatsAppMessage() {
  const lines = cart.value.map((item, index) => {
    return [
      `${index + 1}. ${item.name}`,
      item.size ? `   - Size: ${item.size}` : null,
      `   - Quantity: ${item.quantity}`,
      `   - Line total: N$${item.price * item.quantity}`
    ]
      .filter(Boolean)
      .join('\n')
  })

  const parts = [
    'Hello EduPro LIC, I would like to place a merchandise order.',
    '',
    `Full name: ${orderForm.value.fullName}`,
    `Contact number: ${orderForm.value.contactNumber}`,
    '',
    'Items:',
    lines.join('\n\n'),
    '',
    `Order total: N$${totalPrice.value}`
  ]

  if (orderForm.value.note) {
    parts.push('', `Note: ${orderForm.value.note}`)
  }

  parts.push('', 'Please assist me with the next steps.')

  return parts.join('\n')
}

function openWhatsApp() {
  if (!canCheckout.value) return

  const message = buildWhatsAppMessage()
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

onMounted(() => {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>