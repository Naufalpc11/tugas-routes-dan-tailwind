<template>
  <div class="flex min-h-screen flex-col bg-[var(--surface-muted)] text-[#1f2a44]">
    <Header />
    <main class="flex-1 pt-28 md:pt-32">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import Header from '@/components/Header.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>
