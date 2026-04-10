<template>
  <div class="min-h-screen bg-[var(--color-bg-canvas)] selection:bg-[var(--color-primary)]/20 overflow-x-hidden pt-32 pb-20">
    <div class="container-edu">
      
      <div class="mb-20">
        <span class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-4 js-reveal">The Lifestyle Collection</span>
        <h1 class="hero-statement mb-6 js-reveal">Design your <span class="italic text-[var(--color-primary)]">Own</span>.</h1>
        <p class="text-xl text-[var(--color-text-muted)] font-light max-w-2xl js-reveal">
          Customize official EduPro merchandise — choose your product, pick a color, and place the logo where you want it.
        </p>
      </div>

      <!-- Customizer Section -->
      <div class="grid lg:grid-cols-2 gap-12 mb-20 js-reveal">
        <!-- Product Preview Canvas -->
        <div class="bg-white rounded-2xl p-8 shadow-lg sticky top-32">
          <div class="relative aspect-square bg-gray-50 rounded-xl overflow-hidden border border-[var(--color-border-subtle)]">
            <!-- Base product image with color overlay -->
            <img 
              :src="currentProduct.baseImage" 
              :alt="currentProduct.name"
              class="w-full h-full object-cover"
              :style="{ filter: `brightness(${colorBrightness})` }"
            />
            <!-- Logo overlay with drag & drop -->
            <div 
              ref="logoContainer"
              class="absolute cursor-move"
              :style="logoStyle"
              @mousedown="startDrag"
              @touchstart="startDrag"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/6/6c/EduPro_Logo.png" 
                alt="EduPro Logo"
                class="w-full h-full object-contain drop-shadow-lg"
                :style="{ opacity: logoOpacity, filter: `brightness(0) invert(${logoInvert})` }"
              />
            </div>
          </div>
          
          <div class="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div class="text-center p-3 bg-gray-50 rounded-xl">
              <p class="text-[var(--color-text-muted)] font-light">Logo Opacity</p>
              <input type="range" min="0" max="100" v-model.number="logoOpacityPercent" class="w-full mt-2" />
            </div>
            <div class="text-center p-3 bg-gray-50 rounded-xl">
              <p class="text-[var(--color-text-muted)] font-light">Logo Color</p>
              <div class="flex justify-center gap-3 mt-2">
                <button @click="logoInvert = 0" class="w-6 h-6 rounded-full bg-black border-2 border-white shadow"></button>
                <button @click="logoInvert = 1" class="w-6 h-6 rounded-full bg-white border-2 border-gray-300 shadow"></button>
              </div>
            </div>
          </div>
        </div>

        <!-- Customization Controls -->
        <div class="space-y-8">
          <!-- Product Selector -->
          <div class="bg-white rounded-2xl p-6">
            <h3 class="font-serif text-xl text-[var(--color-secondary)] mb-4">1. Select Product</h3>
            <div class="grid grid-cols-2 gap-3">
              <button
                v-for="product in customizableProducts"
                :key="product.id"
                @click="selectProduct(product)"
                class="p-3 rounded-xl border text-left transition-all"
                :class="currentProduct.id === product.id ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-[var(--color-border-subtle)] hover:border-[var(--color-primary)]'"
              >
                <div class="flex items-center gap-3">
                  <img :src="product.thumbnail" class="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p class="font-bold">{{ product.name }}</p>
                    <p class="text-xs text-[var(--color-text-muted)]">N${{ product.price }}</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <!-- Color Selector -->
          <div class="bg-white rounded-2xl p-6">
            <h3 class="font-serif text-xl text-[var(--color-secondary)] mb-4">2. Choose Color</h3>
            <div class="grid grid-cols-5 gap-3">
              <button
                v-for="color in availableColors"
                :key="color.name"
                @click="selectColor(color)"
                class="h-12 rounded-xl transition-all"
                :style="{ backgroundColor: color.value }"
                :class="selectedColor.name === color.name ? 'ring-2 ring-[var(--color-primary)] ring-offset-2' : ''"
              >
                <span class="sr-only">{{ color.name }}</span>
              </button>
            </div>
            <p class="text-sm text-[var(--color-text-muted)] mt-3">Selected: {{ selectedColor.name }}</p>
          </div>

          <!-- Logo Position -->
          <div class="bg-white rounded-2xl p-6">
            <h3 class="font-serif text-xl text-[var(--color-secondary)] mb-4">3. Position Logo</h3>
            <div class="grid grid-cols-3 gap-2 mb-4">
              <button @click="setLogoPosition('center')" class="p-2 text-xs border rounded-lg">Center</button>
              <button @click="setLogoPosition('top-left')" class="p-2 text-xs border rounded-lg">Top Left</button>
              <button @click="setLogoPosition('top-right')" class="p-2 text-xs border rounded-lg">Top Right</button>
              <button @click="setLogoPosition('bottom-left')" class="p-2 text-xs border rounded-lg">Bottom Left</button>
              <button @click="setLogoPosition('bottom-right')" class="p-2 text-xs border rounded-lg">Bottom Right</button>
              <button @click="resetLogoPosition" class="p-2 text-xs border rounded-lg bg-gray-50">Reset Drag</button>
            </div>
            <p class="text-xs text-[var(--color-text-muted)]">* You can also drag the logo directly on the preview</p>
          </div>

          <!-- Add to Cart -->
          <div class="bg-white rounded-2xl p-6">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-3">
                <button @click="customQty--" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">-</button>
                <span class="font-display font-bold w-8 text-center">{{ customQty }}</span>
                <button @click="customQty++" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">+</button>
              </div>
              <button @click="addCustomToCart" class="btn-primary !py-3">
                Add Custom Item — N${{ currentProduct.price * customQty }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Standard Products Grid -->
      <div class="mt-20">
        <div class="mb-12 text-center">
          <span class="text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)] font-bold block mb-2">Or Choose Ready-Made</span>
          <h2 class="font-serif text-3xl text-[var(--color-secondary)]">Classic Collection</h2>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="item in products" :key="item.id" class="edu-card-interactive group flex flex-col p-0 overflow-hidden rounded-2xl js-reveal">
            <div class="aspect-square bg-white relative overflow-hidden">
              <img :src="item.image" :alt="item.name" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
              <div class="absolute top-4 right-4 bg-[var(--color-secondary)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                N${{ item.price }}
              </div>
            </div>
            
            <div class="p-8 bg-white flex-grow flex flex-col">
              <h3 class="font-serif text-2xl text-[var(--color-secondary)] mb-2">{{ item.name }}</h3>
              <p class="text-sm text-[var(--color-text-muted)] font-light mb-6 flex-grow">{{ item.description }}</p>
              
              <div class="flex items-center justify-between mt-auto pt-6 border-t border-[var(--color-border-subtle)]">
                <div class="flex items-center gap-3">
                  <button @click="updateQty(item.id, -1)" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">-</button>
                  <span class="font-display font-bold w-4 text-center">{{ item.quantity }}</span>
                  <button @click="updateQty(item.id, 1)" class="w-8 h-8 rounded-full border border-[var(--color-border-subtle)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">+</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cart Summary -->
    <Transition name="slide-up">
      <div v-if="totalItems > 0" class="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-50">
        <div class="bg-[var(--color-secondary)] text-white rounded-3xl p-6 shadow-[0_40px_100px_-20px_rgba(13,27,42,0.4)] border border-white/10 backdrop-blur-md">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="text-center md:text-left">
              <p class="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-1">Items Selected: {{ totalItems }}</p>
              <h4 class="font-serif text-3xl">Total: <span class="text-[var(--color-primary-light)]">N${{ totalPrice }}</span></h4>
              <p class="text-[10px] opacity-40 mt-1">*Excluding courier/shipping fees</p>
            </div>
            
            <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button @click="generateWhatsAppMessage(false)" class="px-6 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition-all text-xs uppercase tracking-widest font-bold">
                Local Collection
              </button>
              <button @click="generateWhatsAppMessage(true)" class="btn-primary bg-[#25D366] hover:bg-[#1da851] border-none text-white !py-4">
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
import { ref, computed, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Customizable products
const customizableProducts = ref([
  { id: 101, name: 'Custom Hoodie', price: 480, baseImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974', thumbnail: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=200' },
  { id: 102, name: 'Custom T-Shirt', price: 280, baseImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1974', thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=200' },
  { id: 103, name: 'Custom Mug', price: 180, baseImage: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=2070', thumbnail: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=200' },
]);

// Available colors with brightness adjustment
const availableColors = ref([
  { name: 'Black', value: '#1a1a1a', brightness: 0.7 },
  { name: 'Navy', value: '#1B2A4A', brightness: 0.75 },
  { name: 'Charcoal', value: '#36454F', brightness: 0.8 },
  { name: 'Forest Green', value: '#2E5C3E', brightness: 0.85 },
  { name: 'Burgundy', value: '#6E2C2C', brightness: 0.85 },
  { name: 'White', value: '#F5F5F5', brightness: 1.05 },
  { name: 'Slate Blue', value: '#5B7B9A', brightness: 0.9 },
  { name: 'Sand', value: '#C2A575', brightness: 1.0 },
  { name: 'Olive', value: '#6B705C', brightness: 0.88 },
  { name: 'Heather Grey', value: '#B0B5B9', brightness: 1.02 },
]);

// Current customization state
const currentProduct = ref(customizableProducts.value[0]);
const selectedColor = ref(availableColors.value[0]);
const colorBrightness = ref(0.85);
const logoOpacityPercent = ref(85);
const logoOpacity = computed(() => logoOpacityPercent.value / 100);
const logoInvert = ref(0); // 0 = black/dark, 1 = white/light
const customQty = ref(1);

// Logo positioning
const logoContainer = ref(null);
const logoStyle = ref({
  width: '80px',
  height: '80px',
  position: 'absolute',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  cursor: 'move'
});

let isDragging = false;
let dragStart = { x: 0, y: 0 };
let logoStart = { left: 0, top: 0 };

const startDrag = (e) => {
  isDragging = true;
  const clientX = e.clientX ?? e.touches?.[0]?.clientX;
  const clientY = e.clientY ?? e.touches?.[0]?.clientY;
  dragStart = { x: clientX, y: clientY };
  
  const container = logoContainer.value;
  const leftPx = parseFloat(container.style.left);
  const topPx = parseFloat(container.style.top);
  logoStart = { left: isNaN(leftPx) ? 50 : leftPx, top: isNaN(topPx) ? 50 : topPx };
  
  window.addEventListener('mousemove', onDrag);
  window.addEventListener('mouseup', stopDrag);
  window.addEventListener('touchmove', onDrag);
  window.addEventListener('touchend', stopDrag);
};

const onDrag = (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const clientX = e.clientX ?? e.touches?.[0]?.clientX;
  const clientY = e.clientY ?? e.touches?.[0]?.clientY;
  const deltaX = clientX - dragStart.x;
  const deltaY = clientY - dragStart.y;
  
  let newLeft = logoStart.left + deltaX;
  let newTop = logoStart.top + deltaY;
  
  // Constrain to preview bounds (rough)
  const parentRect = logoContainer.value.parentElement.getBoundingClientRect();
  const logoRect = logoContainer.value.getBoundingClientRect();
  newLeft = Math.min(Math.max(newLeft, 10), parentRect.width - logoRect.width - 10);
  newTop = Math.min(Math.max(newTop, 10), parentRect.height - logoRect.height - 10);
  
  logoStyle.value.left = `${newLeft}px`;
  logoStyle.value.top = `${newTop}px`;
  logoStyle.value.transform = 'none';
};

const stopDrag = () => {
  isDragging = false;
  window.removeEventListener('mousemove', onDrag);
  window.removeEventListener('mouseup', stopDrag);
  window.removeEventListener('touchmove', onDrag);
  window.removeEventListener('touchend', stopDrag);
};

const setLogoPosition = (position) => {
  const parent = logoContainer.value.parentElement;
  if (!parent) return;
  const parentWidth = parent.clientWidth;
  const parentHeight = parent.clientHeight;
  const logoWidth = logoContainer.value.clientWidth;
  const logoHeight = logoContainer.value.clientHeight;
  
  let left, top;
  switch(position) {
    case 'center':
      left = (parentWidth - logoWidth) / 2;
      top = (parentHeight - logoHeight) / 2;
      break;
    case 'top-left':
      left = 20; top = 20;
      break;
    case 'top-right':
      left = parentWidth - logoWidth - 20;
      top = 20;
      break;
    case 'bottom-left':
      left = 20;
      top = parentHeight - logoHeight - 20;
      break;
    case 'bottom-right':
      left = parentWidth - logoWidth - 20;
      top = parentHeight - logoHeight - 20;
      break;
    default: return;
  }
  logoStyle.value.left = `${left}px`;
  logoStyle.value.top = `${top}px`;
  logoStyle.value.transform = 'none';
};

const resetLogoPosition = () => {
  logoStyle.value = {
    width: '80px',
    height: '80px',
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    cursor: 'move'
  };
};

const selectProduct = (product) => {
  currentProduct.value = product;
  resetLogoPosition();
};

const selectColor = (color) => {
  selectedColor.value = color;
  colorBrightness.value = color.brightness;
};

// Standard products (same as original)
const products = ref([
  { id: 1, name: 'Premium Hoodie', price: 450, quantity: 0, description: 'Branded EduPro winter jerseys.', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974' },
  { id: 2, name: 'Legacy Golf Shirt', price: 300, quantity: 0, description: 'Classic polo for institutional excellence.', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974' },
  { id: 3, name: 'Essential T-Shirt', price: 250, quantity: 0, description: 'Cotton crew neck with EduPro primary logo.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1974' },
  { id: 4, name: 'Innovation Mug', price: 150, quantity: 0, description: 'Ceramic matte finish for long research sessions.', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=2070' },
]);

// Custom cart items
const customCartItems = ref([]);

const addCustomToCart = () => {
  if (customQty.value <= 0) return;
  const existingIndex = customCartItems.value.findIndex(item => 
    item.productId === currentProduct.value.id && 
    item.color === selectedColor.value.name &&
    item.logoOpacity === logoOpacityPercent.value &&
    item.logoInvert === logoInvert.value
  );
  
  const customItem = {
    id: Date.now(),
    productId: currentProduct.value.id,
    name: `${currentProduct.value.name} (${selectedColor.value.name})`,
    price: currentProduct.value.price,
    quantity: customQty.value,
    color: selectedColor.value.name,
    logoOpacity: logoOpacityPercent.value,
    logoInvert: logoInvert.value,
    isCustom: true
  };
  
  if (existingIndex !== -1) {
    customCartItems.value[existingIndex].quantity += customQty.value;
  } else {
    customCartItems.value.push(customItem);
  }
  customQty.value = 1;
};

const updateQty = (id, change) => {
  const item = products.value.find(p => p.id === id);
  if (item) item.quantity = Math.max(0, item.quantity + change);
};

// Combined cart items
const allCartItems = computed(() => {
  const standard = products.value.filter(p => p.quantity > 0);
  return [...standard, ...customCartItems.value];
});

const totalItems = computed(() => allCartItems.value.reduce((acc, p) => acc + p.quantity, 0));
const totalPrice = computed(() => allCartItems.value.reduce((acc, p) => acc + (p.quantity * p.price), 0));

const generateWhatsAppMessage = (withCourier) => {
  const selectedItems = allCartItems.value
    .map(p => `- ${p.name} (x${p.quantity}): N$${p.price * p.quantity}`)
    .join('%0A');

  const courierText = withCourier ? "I would also like to include courier/shipping to my location." : "I will collect locally.";
  
  const message = `Hello EduPro LIC! I'd like to place a merchandise order:%0A%0A${selectedItems}%0A%0A*Total: N$${totalPrice.value}*%0A${courierText}`;
  
  window.open(`https://wa.me/264814489950?text=${message}`, '_blank');
};

let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.utils.toArray('.js-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  });
});

onUnmounted(() => {
  ctx?.revert();
  ScrollTrigger.getAll().forEach(st => st.kill());
});
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.6s var(--ease-expo);
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translate(-50%, 100%);
  opacity: 0;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  font-weight: 600;
  transition: all 0.2s;
}
.btn-primary:hover {
  filter: brightness(0.95);
  transform: scale(0.98);
}

input[type="range"] {
  -webkit-appearance: none;
  background: var(--color-border-subtle);
  border-radius: 9999px;
  height: 4px;
}
input[type="range"]:focus {
  outline: none;
}
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-primary);
  cursor: pointer;
}
</style>