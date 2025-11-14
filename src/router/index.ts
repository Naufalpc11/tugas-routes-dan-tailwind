import { createRouter, createWebHistory } from 'vue-router'
import AboutUs from '@/pages/AboutUs.vue'
import Artikel from '@/pages/Artikel.vue'
import ArticleDetail from '@/pages/ArticleDetail.vue'
import ContactPage from '@/pages/ContactPage.vue'
import Home from '@/pages/Home.vue'
import NotFound from '@/pages/NotFound.vue'
import ReportBug from '@/pages/ReportBug.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/about-us',
      name: 'about',
      component: AboutUs,
    },
    {
      path: '/artikel',
      name: 'artikel',
      component: Artikel,
    },
    {
      path: '/artikel/:slug',
      name: 'artikel-detail',
      component: ArticleDetail,
      props: true,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage,
    },
    {
      path: '/report-bug',
      name: 'report-bug',
      component: ReportBug,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFound,
    },
  ],
})

export default router
