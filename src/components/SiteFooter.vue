<template>
  <footer class="main-footer mt-auto bg-[#1a237e] text-white">
    <div
      class="footer-content mx-auto grid max-w-[1200px] gap-8 px-6 pb-10 pt-10 sm:grid-cols-2 lg:grid-cols-4"
    >
      <div class="space-y-3">
        <h3 class="text-xl font-semibold">Apotek Tiarana Farma</h3>
        <p class="leading-relaxed text-white/80">{{ tagline }}</p>
      </div>
      <div class="space-y-3">
        <h3 class="text-xl font-semibold">Kontak</h3>
        <ul class="space-y-3 text-white/90">
          <li class="flex items-center gap-2">
            <img :src="footerIcons.phone" alt="" class="h-5 w-5" />
            <span>{{ contact.phone }}</span>
          </li>
          <li class="flex items-center gap-2">
            <img :src="footerIcons.email" alt="" class="h-5 w-5" />
            <span>{{ contact.email }}</span>
          </li>
          <li class="flex items-start gap-2">
            <img :src="footerIcons.address" alt="" class="mt-1 h-5 w-5" />
            <span>{{ contact.address }}</span>
          </li>
          <li class="flex items-center gap-2">
            <img :src="footerIcons.bug" alt="" class="h-5 w-5" />
            <a href="/report-bug" class="font-semibold text-white transition hover:text-[#90caf9]">
              Laporkan Bug
            </a>
          </li>
        </ul>
      </div>
      <div class="space-y-3">
        <h3 class="text-xl font-semibold">Jam Operasional</h3>
        <ul class="space-y-2 text-white/90">
          <li>{{ hours.weekday }}</li>
          <li>{{ hours.weekend }}</li>
        </ul>
      </div>
      <div class="space-y-3">
        <h3 class="text-xl font-semibold">Ikuti Kami</h3>
        <div class="flex gap-4 text-2xl">
          <a
            :href="socialLinks.facebook || '#'"
            class="transition hover:text-[#90caf9]"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Tiarana Pharmacy"
          >
            <img :src="footerIcons.facebook" alt="Facebook" class="h-6 w-6" />
          </a>
          <a
            :href="socialLinks.instagram || '#'"
            class="transition hover:text-[#90caf9]"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Tiarana Pharmacy"
          >
            <img :src="footerIcons.instagram" alt="Instagram" class="h-6 w-6" />
          </a>
          <a
            :href="socialLinks.whatsapp || '#'"
            class="transition hover:text-[#90caf9]"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Tiarana Pharmacy"
          >
            <img :src="footerIcons.whatsapp" alt="WhatsApp" class="h-6 w-6" />
          </a>
        </div>
      </div>
    </div>
    <div class="footer-bottom bg-black/25 py-4 text-center text-sm text-white/80">
      <p>Ac {{ currentYear }} Apotek Tiarana Farma. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ICONS } from '@/utils/iconRegistry'
import { computed } from 'vue'

const currentYear = new Date().getFullYear()

const defaultFooter = {
  tagline: 'Melayani kebutuhan kesehatan keluarga dengan konsisten dan ramah.',
  contact: {
    phone: '0822-5522-1100',
    email: 'tiaranafarma@gmail.com',
    address: 'Jl. Sepinggan Baru RT.18/RW.10 No.12, Sepinggan, Balikpapan, Kalimantan Timur 76116',
  },
  hours: {
    weekday: 'Senin - Jumat: 08.00 - 22.00 WITA',
    weekend: 'Sabtu - Minggu: 09.00 - 22.00 WITA',
  },
  social_links: {
    facebook: '#',
    instagram: '#',
    whatsapp: '#',
  },
}

const footerIcons = {
  phone: ICONS.whatsapp,
  email: ICONS.comments,
  address: ICONS.locationDot,
  bug: ICONS.bug,
  facebook: ICONS.tiaranaC,
  instagram: ICONS.instagram,
  whatsapp: ICONS.whatsapp,
}

const props = defineProps({
  footer: {
    type: Object,
    default: () => ({}),
  },
})

const footer = computed(() => {
  const source = props.footer ?? {}
  return {
    ...defaultFooter,
    ...source,
    contact: { ...defaultFooter.contact, ...source.contact },
    hours: { ...defaultFooter.hours, ...source.hours },
    social_links: {
      ...defaultFooter.social_links,
      ...(source.social_links ?? source.socialLinks),
    },
  }
})

const tagline = computed(() => footer.value.tagline ?? '')
const contact = computed(() => footer.value.contact ?? {})
const hours = computed(() => footer.value.hours ?? {})
const socialLinks = computed(() => footer.value.social_links ?? {})
</script>
