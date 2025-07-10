// composables/useDropdown.js
import { ref, onMounted, onBeforeUnmount } from 'vue'

export default function useDropdown() {
  const isOpen = ref(false)
  const dropdownRef = ref(null)

  const toggle = () => {
    isOpen.value = !isOpen.value
  }

  const onClickOutside = (event) => {
    if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
      isOpen.value = false
    }
  }

  onMounted(() => {
    document.addEventListener('click', onClickOutside)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('click', onClickOutside)
  })

  return { isOpen, dropdownRef, toggle }
}