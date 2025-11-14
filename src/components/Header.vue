<template>
  <header
    class="main-header fixed left-0 right-0 top-0 z-[1000] bg-white/95 px-4 transition-all duration-300 ease-out shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
    :class="isScrolled ? 'py-4 shadow-[0_2px_15px_rgba(0,0,0,0.12)]' : 'py-6'"
  >
    <nav class="nav-shortcut mx-auto flex max-w-[1200px] items-center justify-between gap-4">
      <RouterLink
        to="/"
        class="logo-link flex items-center gap-3"
        aria-label="Beranda Tiarana Pharmacy"
        @click="closeMenu"
      >
        <img
          :src="logoWithText"
          alt="Tiarana Pharmacy"
          class="logo-image hidden h-14 w-auto object-contain md:block"
        />
        <img
          :src="logoWithoutText"
          alt="Tiarana Pharmacy"
          class="logo-image h-11 w-auto object-contain md:hidden"
        />
      </RouterLink>
      <button
        type="button"
        class="menu-toggle inline-flex h-12 w-12 flex-col items-center justify-center gap-1 rounded-full border border-[#1a237e]/25 text-[#1a237e] transition hover:bg-[#1a237e]/5 md:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span class="menu-toggle__bar block h-[3px] w-6 rounded-full bg-current"></span>
        <span class="menu-toggle__bar block h-[3px] w-6 rounded-full bg-current"></span>
        <span class="menu-toggle__bar block h-[3px] w-6 rounded-full bg-current"></span>
      </button>
      <div
        id="primary-navigation"
        class="nav-links flex items-center gap-6 text-[#1a237e] max-md:absolute max-md:left-4 max-md:right-4 max-md:top-[calc(100%+0.75rem)] max-md:flex-col max-md:rounded-2xl max-md:border max-md:border-[#1a237e]/10 max-md:bg-white/95 max-md:px-5 max-md:py-5 max-md:shadow-[0_10px_30px_rgba(0,0,0,0.1)] max-md:transition-all max-md:duration-200 max-md:ease-out max-md:opacity-0 max-md:pointer-events-none max-md:-translate-y-3"
        :class="
          isMenuOpen ? 'max-md:opacity-100 max-md:pointer-events-auto max-md:translate-y-0' : ''
        "
      >
        <ul class="flex items-center gap-6 max-md:w-full max-md:flex-col">
          <li>
            <RouterLink
              to="/"
              class="nav-link relative text-[1rem] font-semibold text-[#1a237e] transition hover:text-[#0f214f] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#1a237e] after:transition-all hover:after:w-full"
              @click="closeMenu"
              >Home</RouterLink
            >
          </li>
          <li>
            <RouterLink
              to="/about-us"
              class="nav-link relative text-[1rem] font-semibold text-[#1a237e] transition hover:text-[#0f214f] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#1a237e] after:transition-all hover:after:w-full"
              @click="closeMenu"
              >Tentang Kami</RouterLink
            >
          </li>
          <li>
            <RouterLink
              to="/artikel"
              class="nav-link relative text-[1rem] font-semibold text-[#1a237e] transition hover:text-[#0f214f] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#1a237e] after:transition-all hover:after:w-full"
              @click="closeMenu"
              >Artikel</RouterLink
            >
          </li>
          <li>
            <RouterLink
              to="/contact"
              class="nav-link relative text-[1rem] font-semibold text-[#1a237e] transition hover:text-[#0f214f] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#1a237e] after:transition-all hover:after:w-full"
              @click="closeMenu"
              >Kontak</RouterLink
            >
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

defineOptions({
  name: 'MainHeader',
})

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const logoWithText = new URL('../assets/Logo/Logo_Texed.png', import.meta.url).href
const logoWithoutText = new URL('../assets/Logo/Logo_Fix.png', import.meta.url).href

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const handleResize = () => {
  if (window.innerWidth > 768) {
    isMenuOpen.value = false
  }
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
})
</script>
