<template>
  <MainLayout>
    <div class="artikel-page">
      <header class="artikel-hero" role="banner" :style="artikelHeroStyle">
        <div class="artikel-hero__overlay" ref="artikelHeroOverlay">
          <h1 class="hero-title md:text-5xl" ref="artikelHeroTitle">Artikel</h1>
          <p class="hero-subtitle hero-subtitle--primary md:text-2xl" ref="artikelHeroSubtitle">
            Edukasi farmasi, tips kesehatan, info obat, pengumuman, dan promo terbaru dari Tiarana
            Farma.
          </p>
          <div class="artikel-controls" ref="artikelSearchBar">
            <label class="artikel-search" aria-label="Cari artikel">
              <i class="fa-solid fa-magnifying-glass artikel-search__icon" aria-hidden="true"></i>
              <input
                type="search"
                placeholder="Cari artikel..."
                autocomplete="off"
                class="artikel-search__input"
                v-model="query"
              />
            </label>
          </div>
        </div>
      </header>

      <section class="artikel-section" aria-label="Daftar Artikel">
        <div class="artikel-grid" ref="artikelGrid">
          <template v-if="filteredArticles.length">
            <div v-for="article in visibleArticles" :key="article.id" class="w-full max-w-[360px]">
              <ArticleCard :article="article" />
            </div>
          </template>
          <p v-else class="artikel-empty" role="status">tidak ada artikel terkait pencarian anda</p>
        </div>

        <div
          v-if="filteredArticles.length"
          class="artikel-load-more"
          ref="loadMoreSentinel"
          aria-live="polite"
        >
          <span v-if="hasMoreArticles">Gulir untuk menampilkan artikel berikutnya...</span>
          <span v-else>Anda sudah mencapai akhir daftar artikel.</span>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
// @ts-nocheck
import '@/styles/pages/artikel.css'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ArticleCard from '../Components/ArticleCard.vue'
import MainLayout from '../Layouts/MainLayout.vue'
import { initializeArtikelAnimations } from '../animations/artikelAnimations'

defineOptions({
  name: 'ArtikelPage',
})

const artikelHeroImage = new URL('../assets/HeroSection/Article.jpg', import.meta.url).href
const artikelHeroStyle = {
  backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url(${artikelHeroImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}

const props = defineProps({
  articles: {
    type: Array,
    default: () => [],
  },
})

const fallbackImage = new URL('../assets/HeroSection/Article.jpg', import.meta.url).href

const articles = computed(() =>
  props.articles.map((article) => ({
    ...article,
    image: article.image || fallbackImage,
    imageAlt: article.imageAlt || article.title,
    date: article.date || formatDate(article.datetime),
    datetime: article.datetime || article.date,
    href: article.href || `/artikel/${article.slug}`,
  })),
)

const LOAD_STEP = 6

const query = ref('')
const artikelHeroOverlay = ref(null)
const artikelHeroTitle = ref(null)
const artikelHeroSubtitle = ref(null)
const artikelSearchBar = ref(null)
const artikelGrid = ref(null)
const loadMoreSentinel = ref(null)
const visibleCount = ref(LOAD_STEP)

let loadObserver

const filteredArticles = computed(() => {
  const list = articles.value

  if (!query.value.trim()) {
    return list
  }

  const keyword = query.value.trim().toLowerCase()
  return list.filter((article) => {
    const title = (article.title || '').toLowerCase()
    const excerpt = (article.excerpt || '').toLowerCase()
    return title.includes(keyword) || excerpt.includes(keyword)
  })
})

const clampedVisibleCount = computed(() =>
  Math.min(visibleCount.value, filteredArticles.value.length),
)
const visibleArticles = computed(() => filteredArticles.value.slice(0, clampedVisibleCount.value))
const hasMoreArticles = computed(() => clampedVisibleCount.value < filteredArticles.value.length)

function formatDate(input) {
  if (!input) {
    return ''
  }

  const date = new Date(input)
  if (Number.isNaN(date.getTime())) {
    return input
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

const date = new Date(source)
return Number.isNaN(date.getTime()) ? null : date.getTime()

const resetInfiniteScroll = () => {
  visibleCount.value = LOAD_STEP
  if (loadObserver) {
    loadObserver.disconnect()
  }
  requestAnimationFrame(setupObserver)
}

watch(
  () => query.value,
  () => {
    resetInfiniteScroll()
  },
)

watch(
  () => filteredArticles.value.length,
  () => {
    visibleCount.value = LOAD_STEP
  },
)

watch(
  () => loadMoreSentinel.value,
  () => {
    setupObserver()
  },
)

watch(
  () => hasMoreArticles.value,
  (hasMore) => {
    if (!hasMore && loadObserver) {
      loadObserver.disconnect()
    } else if (hasMore) {
      setupObserver()
    }
  },
)

onMounted(() => {
  initializeArtikelAnimations({
    heroOverlay: artikelHeroOverlay.value,
    heroTitle: artikelHeroTitle.value,
    heroSubtitle: artikelHeroSubtitle.value,
    searchBar: artikelSearchBar.value,
    artikelGrid: artikelGrid.value,
  })

  setupObserver()
})

onBeforeUnmount(() => {
  if (loadObserver) {
    loadObserver.disconnect()
  }
})
</script>
