<template>
  <MainLayout>
    <div class="article-detail-page bg-[#f5f7fb] pb-20">
      <template v-if="article">
        <section
          class="article-detail-hero relative flex min-h-[70vh] w-full items-end bg-cover bg-center text-white"
          :style="heroStyle"
        >
          <div class="article-detail-hero__overlay w-full px-4 py-16" ref="heroOverlay">
            <div
              class="article-detail-hero__content mx-auto flex w-full max-w-[1100px] flex-col gap-4"
            >
              <Link
                href="/artikel"
                class="article-detail-back inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/20"
                ref="heroBackButton"
              >
                <i class="fa-solid fa-arrow-left"></i>
                <span>Kembali</span>
              </Link>
              <h1
                class="article-detail-title text-4xl font-extrabold leading-tight md:text-5xl"
                ref="heroTitle"
              >
                {{ article.title }}
              </h1>
              <p class="article-detail-date text-white/80" ref="heroDate">
                {{ formattedDate }}
              </p>
            </div>
          </div>
        </section>

        <section class="article-detail-content px-4 pt-12">
          <article
            class="article-detail-card mx-auto w-full max-w-[900px] rounded-[28px] bg-white p-8 shadow-[0_25px_60px_rgba(19,43,133,0.12)]"
            ref="contentCard"
          >
            <div
              v-if="article.excerpt"
              class="article-detail-intro mb-6 border-l-4 border-[#1a237e] bg-[#f5f7fb] px-6 py-4"
            >
              <p class="article-detail-paragraph text-lg leading-relaxed text-[#3b4861]">
                {{ article.excerpt }}
              </p>
            </div>

            <div
              v-if="bodyHtml"
              class="article-detail-body space-y-4 text-[#1f2a44]"
              v-html="bodyHtml"
            ></div>
          </article>
        </section>
      </template>
      <section
        v-else
        class="article-detail-missing flex min-h-[60vh] items-center justify-center bg-[#f5f7fb] px-4 py-16"
      >
        <div
          class="article-detail-missing__card max-w-xl rounded-[24px] bg-white p-8 text-center shadow-[0_20px_45px_rgba(19,43,133,0.12)]"
        >
          <h1 class="mb-4 text-3xl font-bold text-[#1a237e]">Artikel tidak ditemukan</h1>
          <p class="mb-6 text-[#3b4861]">
            Maaf, artikel yang Anda cari belum tersedia. Silakan kembali ke daftar artikel untuk
            membaca materi lainnya.
          </p>
          <Link
            href="/artikel"
            class="article-detail-back inline-flex items-center gap-2 rounded-full border border-[#1a237e] px-4 py-2 text-[#1a237e] transition hover:bg-[#1a237e] hover:text-white"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Kembali ke Artikel</span>
          </Link>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3'
import { computed, nextTick, onMounted, ref } from 'vue'
import MainLayout from '../Layouts/MainLayout.vue'
import { initializeArticleDetailAnimations } from '../animations/articleDetailAnimations'

const props = defineProps({
  article: {
    type: Object,
    default: null,
  },
})

const heroOverlay = ref(null)
const heroBackButton = ref(null)
const heroTitle = ref(null)
const heroDate = ref(null)
const contentCard = ref(null)

const fallbackHeroImage = new URL('../assets/HeroSection/Article.jpg', import.meta.url).href

const article = computed(() => {
  if (!props.article) {
    return null
  }

  return {
    ...props.article,
    cover_image: props.article.cover_image || fallbackHeroImage,
  }
})

const formattedDate = computed(() => {
  if (!article.value) {
    return ''
  }

  if (article.value.formatted_published_at) {
    return article.value.formatted_published_at
  }

  const source = article.value.published_at
  if (!source) {
    return ''
  }

  const date = new Date(source)
  if (Number.isNaN(date.getTime())) {
    return source
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date)
})

const heroStyle = computed(() => {
  const image = article.value?.cover_image || fallbackHeroImage
  return {
    backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.75)), url(${image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }
})

const bodyHtml = computed(() => article.value?.body ?? '')

onMounted(() => {
  if (!article.value) {
    return
  }

  nextTick(() => {
    initializeArticleDetailAnimations({
      heroOverlay: heroOverlay.value,
      heroTitle: heroTitle.value,
      heroDate: heroDate.value,
      heroBackButton: heroBackButton.value,
      contentCard: contentCard.value,
    })
  })
})
</script>
