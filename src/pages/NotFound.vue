<template>
  <MainLayout>
    <section class="not-found">
      <div class="not-found__content">
        <p class="not-found__code">404</p>
        <h1 class="not-found__title">Halaman tidak ditemukan</h1>
        <p class="not-found__description">
          Jalur yang Anda buka tidak tersedia atau sudah dipindahkan. Pastikan alamat sudah benar
          atau kembali ke halaman utama untuk melanjutkan navigasi.
        </p>
        <div class="not-found__actions">
          <Button href="/" size="lg"> Kembali ke Beranda </Button>
          <Button variant="white" size="lg" class="not-found__secondary" @click="handleBack">
            Halaman Sebelumnya
          </Button>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
// @ts-nocheck
import '@/styles/pages/not-found.css'
import { useRouter } from 'vue-router'
import Button from '../Components/Button.vue'
import MainLayout from '../Layouts/MainLayout.vue'

const router = useRouter()

const handleBack = () => {
  if (window.history.length > 1) {
    window.history.back()
    return
  }
  router.push('/')
}
</script>
