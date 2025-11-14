<template>
  <section
    class="partners-section mx-auto max-w-[1450px] px-4 pb-0 pt-12 transition-all duration-500 ease-out"
    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
    ref="sectionRef"
  >
    <h2 class="section-title text-center text-[1.8rem] font-semibold text-[#1a237e]">
      Bekerjasama dengan berbagai PBF
    </h2>

    <div
      class="partners-marquee overflow-hidden pb-12"
      @mouseenter="paused = true"
      @mouseleave="paused = false"
    >
      <div
        class="marquee-track flex w-max gap-5 animate-[marquee_60s_linear_infinite] motion-reduce:animate-none"
        :style="{ animationPlayState: paused ? 'paused' : 'running' }"
      >
        <div class="marquee-group flex gap-5" v-for="n in 2" :key="n">
          <div
            v-for="(logo, i) in displayLogos"
            :key="`${n}-${i}`"
            class="partner-item flex h-24 w-[220px] items-center justify-center rounded-xl bg-[#f8f9fa] p-5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
            :title="logo.name"
          >
            <img
              v-if="logo.src"
              :src="logo.src"
              :alt="logo.name"
              class="max-h-20 w-full max-w-[180px] object-contain grayscale-[15%]"
            />
            <div v-else class="partner-fallback font-bold tracking-wide text-[#1a237e]">
              {{ logo.name }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed, onMounted, onUnmounted, ref } from 'vue'

const defaultLogos = [
  { name: 'AJM', src: new URL('../assets/PBFLLogo/AJM.png', import.meta.url).href },
  { name: 'APL', src: new URL('../assets/PBFLLogo/APL.png', import.meta.url).href },
  { name: 'BSP', src: new URL('../assets/PBFLLogo/BSP.png', import.meta.url).href },
  { name: 'CSF', src: new URL('../assets/PBFLLogo/CSF.png', import.meta.url).href },
  {
    name: 'Edi Hari Syam',
    src: new URL('../assets/PBFLLogo/EdiHariSyam.png', import.meta.url).href,
  },
  {
    name: 'Elka Alkesindo',
    src: new URL('../assets/PBFLLogo/ElkaAlkesindo.png', import.meta.url).href,
  },
  {
    name: 'Ferto Mulia Pratama',
    src: new URL('../assets/PBFLLogo/FertoMuliaPratama.png', import.meta.url).href,
  },
  {
    name: 'Hidup Bahagia',
    src: new URL('../assets/PBFLLogo/HidupBahagia.png', import.meta.url).href,
  },
  { name: 'Kimia Farma', src: new URL('../assets/PBFLLogo/KimiaFarma.png', import.meta.url).href },
  {
    name: 'Lenko Surya Perkasa',
    src: new URL('../assets/PBFLLogo/LenkoSuryaPerkasa.png', import.meta.url).href,
  },
  {
    name: 'Marga Nusantara Jaya',
    src: new URL('../assets/PBFLLogo/MargaNusantaraJaya.png', import.meta.url).href,
  },
  { name: 'MPI', src: new URL('../assets/PBFLLogo/MPI.png', import.meta.url).href },
  { name: 'PIM', src: new URL('../assets/PBFLLogo/PIM.png', import.meta.url).href },
  { name: 'Sapta Sari', src: new URL('../assets/PBFLLogo/SaptaSari.png', import.meta.url).href },
  {
    name: 'Satrindo Multi Sukses',
    src: new URL('../assets/PBFLLogo/SatrindoMultiSukses.png', import.meta.url).href,
  },
  { name: 'Tempo Scan', src: new URL('../assets/PBFLLogo/TempoScan.png', import.meta.url).href },
]

const props = defineProps({
  logos: {
    type: Array,
    default: () => [],
  },
})

const paused = ref(false)
const sectionRef = ref(null)
const isVisible = ref(false)
let observer = null

const displayLogos = computed(() => {
  const source = Array.isArray(props.logos) && props.logos.length ? props.logos : defaultLogos

  return source.map((logo) => ({
    name: logo?.name ?? '',
    src: logo?.src ?? null,
  }))
})

onMounted(() => {
  const el = sectionRef.value
  if (!el) return

  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (entry && entry.isIntersecting) {
        isVisible.value = true
        if (observer) {
          observer.disconnect()
          observer = null
        }
      }
    },
    { threshold: 0.2 },
  )

  observer.observe(el)
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>
