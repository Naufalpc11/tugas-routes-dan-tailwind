<template>
  <section
    class="articles-highlight mx-auto mb-16 max-w-[1500px] px-5 pb-16 pt-10 transition-all duration-500 ease-out lg:px-8 max-[600px]:pb-12 max-[600px]:pt-8"
    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'"
    ref="sectionRef"
  >
    <div
      class="articles-grid grid gap-10 max-lg:gap-12 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]"
    >
      <article
        class="highlight-card relative flex min-h-[540px] overflow-hidden rounded-[36px] bg-black shadow-[0_28px_55px_rgba(21,31,110,0.33),0_16px_32px_rgba(21,31,110,0.22)] max-[600px]:min-h-[820px] max-[600px]:rounded-[28px]"
      >
        <transition-group
          name="highlight-image"
          tag="div"
          class="media-background-wrapper pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            v-for="layer in backgroundLayers"
            :key="layer.key"
            class="media-background absolute inset-0 bg-cover bg-center bg-no-repeat"
            :style="layer.style"
          ></div>
        </transition-group>
        <div
          class="media-overlay absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.62),rgba(0,0,0,0.52)),rgba(0,0,0,0.45)]"
        ></div>
        <div
          class="content relative z-10 flex flex-1 flex-col justify-between px-8 py-10 text-white lg:px-14 lg:py-12 max-[600px]:px-7 max-[600px]:py-9"
        >
          <div
            class="card-date absolute right-10 top-9 text-base font-medium tracking-[0.02em] text-white/90 max-[600px]:right-6 max-[600px]:top-6"
          >
            {{ displayDate }}
          </div>

          <div class="text mt-40 max-w-[820px] space-y-4">
            <h3
              class="text-3xl font-bold leading-tight lg:text-[2.4rem] max-[600px]:text-[1.85rem]"
            >
              {{ displayTitle }}
            </h3>
            <p class="text-[1.05rem] leading-relaxed text-white/90 max-[600px]:text-[0.98rem]">
              {{ displayExcerpt }}
            </p>
          </div>

          <div class="card-actions mt-8 flex flex-wrap items-center justify-between gap-6">
            <Button :href="primaryArticleHref" size="lg" class="shadow-none"> Baca Artikel </Button>
            <div class="nav-controls inline-flex gap-3" v-if="showNavControls">
              <CircleButton
                :disabled="isPrevDisabled"
                aria-label="Artikel sebelumnya"
                @click="goPrev"
              >
                <i class="fa-solid fa-arrow-left"></i>
              </CircleButton>
              <CircleButton
                :disabled="isNextDisabled"
                aria-label="Artikel selanjutnya"
                @click="goNext"
              >
                <i class="fa-solid fa-arrow-right"></i>
              </CircleButton>
            </div>
          </div>
        </div>
      </article>

      <aside
        class="cta flex max-w-sm flex-col items-end justify-center gap-9 text-right max-lg:items-center max-lg:text-center"
      >
        <div class="cta-heading space-y-2">
          <h2
            class="text-4xl font-extrabold leading-tight text-transparent bg-gradient-to-b from-[#0d19a3] to-[#2f3df5] bg-clip-text"
          >
            <span>Dapatkan Berita dan Artikel Terbaru</span>
          </h2>
          <p class="text-base text-[#384059]">
            Jelajahi informasi kesehatan terkurasi langsung dari apoteker kami.
          </p>
        </div>
        <Button
          :href="secondaryHref"
          size="lg"
          icon-position="right"
          class="self-end max-lg:self-center"
        >
          Selengkapnya
          <template #icon>
            <i class="fa-solid fa-arrow-right"></i>
          </template>
        </Button>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
// @ts-nocheck
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import Button from './Button.vue'
import CircleButton from './CircleButton.vue'

const sectionRef = ref(null)
const isVisible = ref(false)
let observer = null
const backgroundLayers = ref([])
const backgroundTimeout = ref(null)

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
    { threshold: 0.25 },
  )

  observer.observe(el)
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }

  if (backgroundTimeout.value) {
    clearTimeout(backgroundTimeout.value)
    backgroundTimeout.value = null
  }
})

const props = defineProps({
  articles: {
    type: Array,
    default: () => [],
  },
  title: { type: String, default: 'Amoksisilin: Kapan Perlu Kapan Tidak' },
  excerpt: {
    type: String,
    default:
      'Ketahui kapan antibiotik benar-benar diperlukan, bagaimana penggunaannya yang aman, dan risiko resistensi bila digunakan tidak tepat.',
  },
  date: { type: String, default: '2025/09/26' },
  image: { type: String, default: null },
  primaryHref: { type: String, default: '#' },
  secondaryHref: { type: String, default: '#' },
})

const activeIndex = ref(0)
const availableArticles = computed(() => props.articles ?? [])
const hasArticles = computed(() => availableArticles.value.length > 0)

watch(
  () => availableArticles.value.length,
  (length) => {
    if (length === 0) {
      activeIndex.value = 0
      return
    }

    if (activeIndex.value >= length) {
      activeIndex.value = length - 1
    }

    if (activeIndex.value < 0) {
      activeIndex.value = 0
    }
  },
)

const currentArticle = computed(() => {
  if (!hasArticles.value) {
    return {
      title: props.title,
      excerpt: props.excerpt,
      published_at: props.date,
      cover_image_url: props.image,
      url: props.primaryHref,
    }
  }

  return availableArticles.value[activeIndex.value] ?? availableArticles.value[0]
})

const articleKey = computed(() => {
  const article = currentArticle.value
  if (!article) {
    return `fallback-${activeIndex.value}`
  }

  return (
    article.id ??
    article.slug ??
    (article.title ? article.title.toString() : `article-${activeIndex.value}`)
  )
})

const backgroundKey = computed(() => `bg-${articleKey.value}`)

const displayTitle = computed(() => currentArticle.value?.title ?? props.title)
const displayExcerpt = computed(() => currentArticle.value?.excerpt ?? props.excerpt)
const displayDate = computed(() => currentArticle.value?.published_at ?? props.date)

const primaryArticleHref = computed(() => {
  if (hasArticles.value) {
    const article = currentArticle.value
    if (!article) {
      return props.primaryHref
    }

    if (article.url) {
      return article.url
    }

    if (article.slug) {
      return `/artikel/${article.slug}`
    }
  }

  return props.primaryHref
})

const showNavControls = computed(() => availableArticles.value.length > 1)
const isPrevDisabled = computed(() => !showNavControls.value)
const isNextDisabled = computed(() => !showNavControls.value)

const goPrev = () => {
  if (!showNavControls.value) return
  const total = availableArticles.value.length
  activeIndex.value = (activeIndex.value - 1 + total) % total
}

const goNext = () => {
  if (!showNavControls.value) return
  const total = availableArticles.value.length
  activeIndex.value = (activeIndex.value + 1) % total
}

const bgStyle = computed(() => {
  const coverImage = currentArticle.value?.cover_image_url ?? props.image

  if (coverImage) {
    return {
      backgroundImage: `url(${coverImage})`,
    }
  }

  return {
    backgroundColor: '#000',
    backgroundImage: 'none',
  }
})

const applyBackgroundLayer = () => {
  const style = { ...bgStyle.value }
  const layerKey = `${backgroundKey.value}-${Date.now()}`

  backgroundLayers.value = [...backgroundLayers.value.slice(-1), { key: layerKey, style }]

  if (backgroundTimeout.value) {
    clearTimeout(backgroundTimeout.value)
  }

  backgroundTimeout.value = setTimeout(() => {
    backgroundLayers.value = backgroundLayers.value.slice(-1)
    backgroundTimeout.value = null
  }, 350)
}

watch(
  () => backgroundKey.value,
  () => {
    applyBackgroundLayer()
  },
  { immediate: true },
)
</script>
