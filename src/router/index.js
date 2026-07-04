import { createRouter, createWebHistory } from 'vue-router'
import Loader from '../views/Loader.vue'
import Office from '../views/Office.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Loader,
      meta: {
        title: 'Portfolio | Yashwanth Ponnam - Data Scientist & Developer',
        metaTags: [
          {
            rel: 'canonical',
            href: 'https://yashwanth-portfolio.web.app'
          },
          {
            name: 'title',
            content: 'Portfolio | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            name: 'description',
            content:
              'Explore the interactive portfolio of Yashwanth Ponnam, a B.Tech Data Science student and AI/ML enthusiast building full-stack AI applications with Python, FastAPI, React, and Google Cloud.'
          },
          {
            name: 'keywords',
            content: 'portfolio, yashwanth ponnam, data science, machine learning, AI, FastAPI, React, Python, Google Cloud, full stack'
          },
          {
            name: 'author',
            content: 'Yashwanth Ponnam'
          },
          {
            name: 'robots',
            content: 'index, follow'
          },
          {
            name: 'theme-color',
            content: '#000000'
          },
          {
            name: 'mobile-web-app-capable',
            content: 'yes'
          },
          {
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'black'
          },
          {
            name: 'apple-mobile-web-app-title',
            content: 'Portfolio | Yashwanth Ponnam'
          },
          {
            name: 'application-name',
            content: 'Portfolio | Yashwanth Ponnam'
          },
          {
            name: 'twitter:card',
            content: 'summary'
          },
          {
            name: 'twitter:title',
            content: 'Portfolio | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            name: 'twitter:description',
            content:
              'Explore the interactive portfolio of Yashwanth Ponnam, a B.Tech Data Science student and AI/ML enthusiast.'
          },
          {
            name: 'twitter:image',
            content: 'https://yashwanth-portfolio.web.app/img/logo-portfolio-black.webp'
          },
          {
            name: 'twitter:image:alt',
            content: 'Portfolio Logo - Yashwanth Ponnam'
          },
          {
            property: 'og:type',
            content: 'website'
          },
          {
            property: 'og:title',
            content: 'Portfolio | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            property: 'og:description',
            content:
              'Explore the interactive portfolio of Yashwanth Ponnam, a B.Tech Data Science student and AI/ML enthusiast.'
          },
          {
            property: 'og:site_name',
            content: 'Portfolio | Yashwanth Ponnam'
          },
          {
            property: 'og:url',
            content: 'https://yashwanth-portfolio.web.app'
          },
          {
            property: 'og:image',
            content: 'https://yashwanth-portfolio.web.app/img/logo-portfolio-black.webp'
          },
          {
            property: 'og:image:alt',
            content: 'Portfolio Logo - Yashwanth Ponnam'
          },
          {
            property: 'og:locale',
            content: 'en_US'
          }
        ]
      }
    },
    {
      path: '/office',
      name: 'Office',
      component: Office,
      meta: {
        title: 'Desktop | Yashwanth Ponnam - Data Scientist & Developer',
        metaTags: [
          {
            rel: 'canonical',
            href: 'https://yashwanth-portfolio.web.app/office'
          },
          {
            name: 'title',
            content: 'Desktop | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            name: 'description',
            content:
              'Explore the interactive portfolio desktop of Yashwanth Ponnam — Data Science, AI/ML, and full-stack development.'
          },
          {
            name: 'keywords',
            content: 'desktop, yashwanth ponnam, data science, machine learning, AI, FastAPI, React, Python, Google Cloud'
          },
          {
            name: 'author',
            content: 'Yashwanth Ponnam'
          },
          {
            name: 'robots',
            content: 'index, follow'
          },
          {
            name: 'theme-color',
            content: '#000000'
          },
          {
            name: 'mobile-web-app-capable',
            content: 'yes'
          },
          {
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'black'
          },
          {
            name: 'apple-mobile-web-app-title',
            content: 'Desktop | Yashwanth Ponnam'
          },
          {
            name: 'application-name',
            content: 'Desktop | Yashwanth Ponnam'
          },
          {
            name: 'twitter:card',
            content: 'summary'
          },
          {
            name: 'twitter:title',
            content: 'Desktop | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            name: 'twitter:description',
            content:
              'Explore the interactive portfolio desktop of Yashwanth Ponnam — Data Science, AI/ML, and full-stack development.'
          },
          {
            name: 'twitter:image',
            content: 'https://yashwanth-portfolio.web.app/img/logo-portfolio-black.webp'
          },
          {
            name: 'twitter:image:alt',
            content: 'Portfolio Logo - Yashwanth Ponnam'
          },
          {
            name: 'og:type',
            content: 'website'
          },
          {
            name: 'og:title',
            content: 'Desktop | Yashwanth Ponnam - Data Scientist & Developer'
          },
          {
            name: 'og:description',
            content:
              'Explore the interactive portfolio desktop of Yashwanth Ponnam — Data Science, AI/ML, and full-stack development.'
          },
          {
            name: 'og:site_name',
            content: 'Desktop | Yashwanth Ponnam'
          },
          {
            name: 'og:url',
            content: 'https://yashwanth-portfolio.web.app/office'
          },
          {
            name: 'og:image',
            content: 'https://yashwanth-portfolio.web.app/img/logo-portfolio-black.webp'
          },
          {
            name: 'og:image:alt',
            content: 'Portfolio Logo - Yashwanth Ponnam'
          },
          {
            name: 'og:locale',
            content: 'en_US'
          }
        ]
      }
    }
  ]
})

export default router
