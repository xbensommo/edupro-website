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
          Design the <span class="italic text-[var(--color-primary)]">Legacy</span>.
        </h1>

        <p 
          data-aos="fade-up" 
          data-aos-delay="200" 
          class="text-xl text-[var(--color-text-muted)] font-light max-w-2xl"
        >
          Official EduPro branded merchandise, redesigned as a premium mini-commerce experience where clients can configure
          their own apparel and accessories before continuing on WhatsApp.
        </p>
      </div>

      <section class="mb-12">
        <div data-aos="fade-up" class="flex items-end justify-between gap-6 mb-6">
          <div>
            <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">Step 01</p>
            <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Choose your merchandise</h2>
          </div>
          <p class="text-sm text-[var(--color-text-muted)] hidden md:block">
            Same theme. Smarter buying flow.
          </p>
        </div>

        <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          <button
            v-for="(item, index) in products"
            :key="item.id"
            type="button"
            @click="selectedProductId = item.id"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
            class="edu-card-interactive group flex flex-col p-0 overflow-hidden rounded-2xl text-left transition-all duration-300"
            :class="selectedProductId === item.id ? 'ring-2 ring-[var(--color-primary)] scale-[1.01]' : ''"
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

              <div
                v-if="selectedProductId === item.id"
                class="absolute left-4 bottom-4 bg-[var(--color-primary)] text-[var(--color-secondary)] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest"
              >
                Selected
              </div>
            </div>

            <div class="p-8 bg-white flex-grow flex flex-col">
              <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-2">{{ item.name }}</h3>
              <p class="text-sm text-[var(--color-text-muted)] font-light mb-6 flex-grow">{{ item.description }}</p>

              <div class="pt-5 border-t border-[var(--color-border-subtle)]">
                <span class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold">
                  Customize this item
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      <section class="grid xl:grid-cols-[1.08fr_0.92fr] gap-8 mb-12">
        <div data-aos="fade-up" class="edu-card-interactive rounded-[2rem] bg-white p-6 md:p-8 overflow-hidden">
          <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-8">
            <div>
              <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">Step 02</p>
              <h2 class="font-serif text-3xl text-[var(--color-secondary)]">{{ selectedProduct.name }}</h2>
              <p class="text-[var(--color-text-muted)] font-light mt-2 max-w-xl">
                {{ selectedProduct.previewText }}
              </p>
            </div>

            <div class="md:text-right">
              <p class="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold mb-1">Starting at</p>
              <p class="font-serif text-3xl text-[var(--color-secondary)]">N${{ selectedProduct.price }}</p>
            </div>
          </div>

          <div
            class="rounded-[2rem] border border-[var(--color-border-subtle)] p-5 md:p-6 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(244,241,237,0.9))]"
          >
            <div class="grid md:grid-cols-2 gap-5">
              <div
                v-for="side in activePreviewSides"
                :key="side"
                class="preview-panel rounded-[1.75rem] p-4 sm:p-5"
              >
                <div class="flex items-center justify-between mb-4">
                  <span class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold">
                    {{ sideLabel(side) }}
                  </span>

                  <span class="tag-chip">
                    {{ selectedColor.name }}
                  </span>
                </div>

                <div class="preview-stage">
                  <div class="preview-surface">
                    <div
                      v-if="selectedProduct.kind !== 'mug'"
                      class="garment-shell"
                      :class="[
                        `garment-${selectedProduct.kind}`,
                        { 'garment-light': selectedColor.isLight }
                      ]"
                      :style="previewColorStyle"
                    >
                      <div v-if="selectedProduct.kind === 'hoodie'" class="garment-hood"></div>
                      <div v-if="selectedProduct.kind === 'hoodie'" class="garment-pocket"></div>
                      <div v-if="selectedProduct.kind === 'golf'" class="garment-collar"></div>
                      <div v-if="selectedProduct.kind === 'golf'" class="garment-placket"></div>
                    </div>

                    <div
                      v-else
                      class="mug-shell"
                      :class="{ 'garment-light': selectedColor.isLight }"
                      :style="previewColorStyle"
                    ></div>

                    <img
                      v-for="logo in logosForSide(side)"
                      :key="logo.key"
                      :src="BRAND_LOGO"
                      alt="EduPro logo"
                      class="absolute object-contain pointer-events-none select-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.16)]"
                      :style="logo.style"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap gap-3">
              <span class="tag-chip">Color: {{ selectedColor.name }}</span>
              <span class="tag-chip">Size: {{ selectedProduct.hasSizes ? designer.size : 'One size' }}</span>
              <span class="tag-chip">Logo: {{ selectedPlacement.label }}</span>
              <span class="tag-chip">Qty: {{ designer.quantity }}</span>
            </div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" class="edu-card-interactive rounded-[2rem] bg-white p-6 md:p-8">
          <div class="mb-8">
            <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">Step 03</p>
            <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Customize your design</h2>
            <p class="text-[var(--color-text-muted)] font-light mt-2">
              Choose the color, size, placement, and quantity before adding it to the cart.
            </p>
          </div>

          <div class="space-y-8">
            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-4">
                Available colors
              </label>

              <div class="flex flex-wrap gap-3">
                <button
                  v-for="color in selectedProductColors"
                  :key="color.id"
                  type="button"
                  @click="designer.color = color.id"
                  class="color-chip"
                  :class="designer.color === color.id ? 'color-chip-active' : ''"
                >
                  <span class="color-swatch" :style="{ backgroundColor: color.hex }"></span>
                  <span class="text-sm">{{ color.name }}</span>
                </button>
              </div>
            </div>

            <div v-if="selectedProduct.hasSizes">
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-4">
                Size
              </label>

              <div class="flex flex-wrap gap-3">
                <button
                  v-for="size in selectedProduct.sizes"
                  :key="size"
                  type="button"
                  @click="designer.size = size"
                  class="option-chip"
                  :class="designer.size === size ? 'option-chip-active' : ''"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <div v-else>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-4">
                Size
              </label>
              <div class="tag-chip">One size</div>
            </div>

            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-4">
                Logo placement
              </label>

              <div class="grid sm:grid-cols-2 gap-3">
                <button
                  v-for="placement in selectedProduct.placements"
                  :key="placement.id"
                  type="button"
                  @click="designer.placement = placement.id"
                  class="placement-chip"
                  :class="designer.placement === placement.id ? 'placement-chip-active' : ''"
                >
                  <span class="block text-sm font-semibold text-[var(--color-secondary)] mb-1">
                    {{ placement.label }}
                  </span>
                  <span class="block text-xs text-[var(--color-text-muted)] font-light">
                    {{ placement.helper }}
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-4">
                Quantity
              </label>

              <div class="flex items-center justify-between rounded-2xl border border-[var(--color-border-subtle)] px-4 py-3">
                <button
                  type="button"
                  @click="changeDesignerQuantity(-1)"
                  class="qty-btn"
                >
                  -
                </button>

                <div class="text-center">
                  <div class="font-serif text-3xl text-[var(--color-secondary)]">{{ designer.quantity }}</div>
                  <div class="text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-muted)] font-bold">Units</div>
                </div>

                <button
                  type="button"
                  @click="changeDesignerQuantity(1)"
                  class="qty-btn"
                >
                  +
                </button>
              </div>
            </div>

            <div class="rounded-[1.75rem] border border-[var(--color-border-subtle)] p-5 bg-[var(--color-bg-canvas)]">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-2">
                    Current design
                  </p>
                  <h3 class="font-serif text-2xl text-[var(--color-secondary)]">{{ selectedProduct.name }}</h3>
                  <p class="text-sm text-[var(--color-text-muted)] font-light mt-2">
                    {{ selectedColor.name }} · {{ selectedPlacement.label }} · {{ selectedProduct.hasSizes ? designer.size : 'One size' }}
                  </p>
                </div>

                <div class="text-right">
                  <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-2">Subtotal</p>
                  <p class="font-serif text-3xl text-[var(--color-secondary)]">N${{ designerSubtotal }}</p>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  type="button"
                  @click="addToCart"
                  class="btn-primary flex-1"
                >
                  Add to cart
                </button>

                <button
                  type="button"
                  @click="resetDesigner"
                  class="px-6 py-4 rounded-xl border border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-canvas)] transition-all text-xs uppercase tracking-widest font-bold text-[var(--color-secondary)]"
                >
                  Reset design
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="grid xl:grid-cols-[1.08fr_0.92fr] gap-8">
        <div data-aos="fade-up" class="edu-card-interactive rounded-[2rem] bg-white p-6 md:p-8">
          <div class="flex items-start justify-between gap-5 mb-8">
            <div>
              <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">Step 04</p>
              <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Cart summary</h2>
              <p class="text-[var(--color-text-muted)] font-light mt-2">
                Every item keeps its own color, size, print placement, and quantity.
              </p>
            </div>

            <div class="text-right">
              <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-1">Order total</p>
              <p class="font-serif text-3xl text-[var(--color-secondary)]">N${{ totalPrice }}</p>
            </div>
          </div>

          <div v-if="cart.length" class="space-y-4">
            <div
              v-for="item in cart"
              :key="item.signature"
              class="rounded-[1.75rem] border border-[var(--color-border-subtle)] p-5"
            >
              <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <span class="inline-block w-3 h-3 rounded-full border border-black/10" :style="{ backgroundColor: item.colorHex }"></span>
                    <h3 class="font-serif text-2xl text-[var(--color-secondary)]">{{ item.name }}</h3>
                  </div>

                  <div class="flex flex-wrap gap-2 mb-4">
                    <span class="tag-chip">{{ item.colorName }}</span>
                    <span class="tag-chip">{{ item.size }}</span>
                    <span class="tag-chip">{{ item.placementLabel }}</span>
                  </div>

                  <div class="flex items-center gap-3">
                    <button type="button" @click="updateCartQty(item.signature, -1)" class="qty-mini-btn">-</button>
                    <span class="w-8 text-center font-display font-bold text-[var(--color-secondary)]">{{ item.quantity }}</span>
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

                <div class="lg:text-right">
                  <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-2">Line total</p>
                  <p class="font-serif text-2xl text-[var(--color-secondary)]">N${{ item.basePrice * item.quantity }}</p>
                </div>
              </div>
            </div>
          </div>

          <div
            v-else
            class="rounded-[1.75rem] border border-dashed border-[var(--color-border-subtle)] p-10 text-center"
          >
            <p class="font-serif text-2xl text-[var(--color-secondary)] mb-2">Your cart is still empty</p>
            <p class="text-[var(--color-text-muted)] font-light">
              Configure a product above and add it to the cart.
            </p>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" class="edu-card-interactive rounded-[2rem] bg-white p-6 md:p-8">
          <div class="mb-8">
            <p class="text-[10px] uppercase tracking-[0.35em] text-[var(--color-primary)] font-bold mb-2">Step 05</p>
            <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Buyer details</h2>
            <p class="text-[var(--color-text-muted)] font-light mt-2">
              Add your name and contact number so the WhatsApp handoff is ready.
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
                class="edu-input"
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
                class="edu-input"
              />
            </div>

            <div>
              <label class="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-3">
                Special note
              </label>
              <textarea
                v-model.trim="orderForm.note"
                rows="5"
                placeholder="Any embroidery/printing note, deadline, or special request..."
                class="edu-input resize-none"
              ></textarea>
            </div>

            <div class="rounded-[1.75rem] border border-[var(--color-border-subtle)] p-5 bg-[var(--color-bg-canvas)]">
              <p class="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-muted)] font-bold mb-3">
                WhatsApp handoff status
              </p>

              <p class="text-sm font-light text-[var(--color-text-muted)]">
                {{ checkoutHint }}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <Transition name="slide-up">
      <div v-if="totalItems > 0" class="fixed bottom-10 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl z-50">
        <div class="bg-[var(--color-secondary)] text-white rounded-[2rem] p-5 md:p-6 shadow-[0_40px_100px_-20px_rgba(13,27,42,0.4)] border border-white/10 backdrop-blur-md">
          <div class="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div class="text-center lg:text-left">
              <p class="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-1">Items Selected: {{ totalItems }}</p>
              <h4 class="font-serif text-3xl">Total: <span class="text-[var(--color-primary-light)]">N${{ totalPrice }}</span></h4>
              <p class="text-[10px] opacity-40 mt-1">*Excluding courier/shipping fees</p>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <button
                type="button"
                @click="openWhatsApp('Local collection')"
                :disabled="!canCheckout"
                class="px-6 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition-all text-xs uppercase tracking-widest font-bold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Local Collection
              </button>

              <button
                type="button"
                @click="openWhatsApp('Courier delivery')"
                :disabled="!canCheckout"
                class="btn-primary bg-[#25D366] hover:bg-[#1da851] border-none text-white !py-4 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <i class="fab fa-whatsapp mr-2 text-lg"></i>
                Order with Courier
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const WHATSAPP_NUMBER = '264814489950'
const BRAND_LOGO = new URL('@/assets/logo.png', import.meta.url).href

const COLOR_MAP = {
  navy: { id: 'navy', name: 'Midnight Navy', hex: '#0D1B2A', isLight: false },
  black: { id: 'black', name: 'Graphite Black', hex: '#111827', isLight: false },
  white: { id: 'white', name: 'Classic White', hex: '#F8FAFC', isLight: true },
  brown: { id: 'brown', name: 'Heritage Brown', hex: '#8B5E3C', isLight: false },
  sand: { id: 'sand', name: 'Campus Sand', hex: '#D8C2A8', isLight: true },
  grey: { id: 'grey', name: 'Ash Grey', hex: '#9CA3AF', isLight: true }
}

const products = [
  {
    id: 'hoodie',
    name: 'Premium Hoodie',
    price: 450,
    kind: 'hoodie',
    hasSizes: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: ['navy', 'black', 'sand', 'grey'],
    placements: [
      { id: 'leftChest', label: 'Left chest icon', helper: 'Small logo on the heart side.' },
      { id: 'frontCenter', label: 'Front center', helper: 'Larger centered front logo.' },
      { id: 'fullBack', label: 'Full back', helper: 'Large statement logo at the back.' },
      { id: 'bothSides', label: 'Left chest + back', helper: 'Front icon and full back logo.' }
    ],
    previewText: 'Heavyweight branded hoodie with premium front and back print positioning.',
    description: 'Branded EduPro winter jersey with a stronger, more premium custom flow.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974'
  },
  {
    id: 'golf',
    name: 'Legacy Golf Shirt',
    price: 300,
    kind: 'golf',
    hasSizes: true,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['white', 'navy', 'black', 'grey'],
    placements: [
      { id: 'leftChest', label: 'Left chest icon', helper: 'Classic institutional polo branding.' },
      { id: 'frontCenter', label: 'Front center', helper: 'Modern centered logo placement.' },
      { id: 'fullBack', label: 'Full back', helper: 'Large back print for events or staff.' },
      { id: 'bothSides', label: 'Left chest + back', helper: 'Best for premium branded uniform sets.' }
    ],
    previewText: 'Refined polo presentation for staff wear, formal academic events, and premium merchandise.',
    description: 'Classic golf shirt for institutional excellence and branded team presentation.',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974'
  },
  {
    id: 'tshirt',
    name: 'Essential T-Shirt',
    price: 250,
    kind: 'tshirt',
    hasSizes: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: ['white', 'navy', 'black', 'brown', 'grey'],
    placements: [
      { id: 'leftChest', label: 'Left chest icon', helper: 'Small chest icon placement.' },
      { id: 'frontCenter', label: 'Front center', helper: 'Bold central logo layout.' },
      { id: 'fullBack', label: 'Full back', helper: 'Large print on the back only.' },
      { id: 'bothSides', label: 'Left chest + back', helper: 'Front icon and branded back print.' }
    ],
    previewText: 'Clean cotton T-shirt with a modern merch-builder experience and flexible logo positioning.',
    description: 'Soft cotton tee with EduPro branding, now customizable by the buyer.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1974'
  },
  {
    id: 'mug',
    name: 'Innovation Mug',
    price: 150,
    kind: 'mug',
    hasSizes: false,
    sizes: ['One Size'],
    colors: ['white', 'navy', 'black', 'brown'],
    placements: [
      { id: 'oneSide', label: 'Single side', helper: 'One clean logo placement on the mug.' },
      { id: 'doubleSide', label: 'Double side', helper: 'Logo appears on both visible sides.' },
      { id: 'wrap', label: 'Wide wrap', helper: 'Broader logo coverage for maximum visibility.' }
    ],
    previewText: 'Premium mug mockup with print placement choices tailored for branded desk merchandise.',
    description: 'Ceramic mug for study sessions, office desks, and branded gifting.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=2070'
  }
]

const LOGO_LAYOUTS = {
  leftChest: {
    front: [{ top: '34%', left: '42%', width: '17%' }]
  },
  frontCenter: {
    front: [{ top: '39%', left: '50%', width: '30%' }]
  },
  fullBack: {
    back: [{ top: '38%', left: '50%', width: '42%' }]
  },
  bothSides: {
    front: [{ top: '34%', left: '42%', width: '17%' }],
    back: [{ top: '38%', left: '50%', width: '42%' }]
  },
  oneSide: {
    front: [{ top: '50%', left: '50%', width: '36%' }]
  },
  doubleSide: {
    front: [{ top: '50%', left: '50%', width: '36%' }],
    back: [{ top: '50%', left: '50%', width: '36%' }]
  },
  wrap: {
    front: [{ top: '50%', left: '50%', width: '56%' }]
  }
}

const selectedProductId = ref(products[0].id)
const designer = ref({
  color: 'navy',
  size: 'M',
  placement: 'leftChest',
  quantity: 1
})

const cart = ref([])
const orderForm = ref({
  fullName: '',
  contactNumber: '',
  note: ''
})

const selectedProduct = computed(() => {
  return products.find(product => product.id === selectedProductId.value) || products[0]
})

const selectedProductColors = computed(() => {
  return selectedProduct.value.colors.map(colorId => COLOR_MAP[colorId])
})

const selectedColor = computed(() => {
  return COLOR_MAP[designer.value.color] || COLOR_MAP.navy
})

const selectedPlacement = computed(() => {
  return selectedProduct.value.placements.find(item => item.id === designer.value.placement) || selectedProduct.value.placements[0]
})

const previewColorStyle = computed(() => ({
  '--merch-color': selectedColor.value.hex
}))

const designerSubtotal = computed(() => selectedProduct.value.price * designer.value.quantity)

const activePreviewSides = computed(() => {
  const sides = Object.keys(LOGO_LAYOUTS[designer.value.placement] || {})
  return sides.length ? sides : ['front']
})

const totalItems = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.basePrice * item.quantity), 0)
})

const canCheckout = computed(() => {
  return cart.value.length > 0 && orderForm.value.fullName.trim() && orderForm.value.contactNumber.trim()
})

const checkoutHint = computed(() => {
  if (!cart.value.length) return 'Add at least one custom item to the cart.'
  if (!orderForm.value.fullName.trim()) return 'Add the buyer full name to unlock WhatsApp checkout.'
  if (!orderForm.value.contactNumber.trim()) return 'Add the buyer contact number to unlock WhatsApp checkout.'
  return 'Ready. You can continue on WhatsApp using the checkout bar below.'
})

watch(
  () => selectedProductId.value,
  () => {
    resetDesigner()
  },
  { immediate: true }
)

function resetDesigner() {
  const product = selectedProduct.value
  designer.value = {
    color: product.colors[0],
    size: product.sizes[0],
    placement: product.placements[0].id,
    quantity: 1
  }
}

function sideLabel(side) {
  if (side === 'front') return 'Front view'
  if (side === 'back') return 'Back view'
  return 'Preview'
}

function logosForSide(side) {
  const layouts = LOGO_LAYOUTS[designer.value.placement]?.[side] || []

  return layouts.map((layout, index) => ({
    key: `${designer.value.placement}-${side}-${index}`,
    style: {
      top: layout.top,
      left: layout.left,
      width: layout.width,
      transform: 'translate(-50%, -50%)'
    }
  }))
}

function changeDesignerQuantity(change) {
  designer.value.quantity = Math.max(1, designer.value.quantity + change)
}

function buildSignature(product, config) {
  return [
    product.id,
    config.color,
    config.size,
    config.placement
  ].join('__')
}

function addToCart() {
  const product = selectedProduct.value
  const signature = buildSignature(product, designer.value)
  const existing = cart.value.find(item => item.signature === signature)

  if (existing) {
    existing.quantity += designer.value.quantity
    return
  }

  cart.value.push({
    signature,
    productId: product.id,
    name: product.name,
    basePrice: product.price,
    colorId: designer.value.color,
    colorName: selectedColor.value.name,
    colorHex: selectedColor.value.hex,
    size: product.hasSizes ? designer.value.size : 'One Size',
    placement: designer.value.placement,
    placementLabel: selectedPlacement.value.label,
    quantity: designer.value.quantity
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

function buildWhatsAppMessage(deliveryMode) {
  const lines = cart.value.map((item, index) => {
    return [
      `${index + 1}. ${item.name}`,
      `   - Color: ${item.colorName}`,
      `   - Size: ${item.size}`,
      `   - Logo placement: ${item.placementLabel}`,
      `   - Quantity: ${item.quantity}`,
      `   - Line total: N$${item.basePrice * item.quantity}`
    ].join('\n')
  })

  const parts = [
    'Hello EduPro LIC, I would like to place a merchandise order.',
    '',
    `Full name: ${orderForm.value.fullName}`,
    `Contact number: ${orderForm.value.contactNumber}`,
    `Delivery / Collection: ${deliveryMode}`,
    '',
    'Items:',
    lines.join('\n\n'),
    '',
    `Order total: N$${totalPrice.value}`
  ]

  if (orderForm.value.note.trim()) {
    parts.push('', `Special note: ${orderForm.value.note}`)
  }

  parts.push('', 'Please assist me with the next steps.')

  return parts.join('\n')
}

function openWhatsApp(deliveryMode) {
  if (!canCheckout.value) return

  const message = buildWhatsAppMessage(deliveryMode)
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

onMounted(() => {
  // Initialize AOS instead of GSAP
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  })
})
</script>