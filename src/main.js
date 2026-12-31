import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import CategoryView from './views/CategoryView.vue'
import ServiceDetailView from './views/ServiceDetailView.vue'
import AboutView from './views/AboutView.vue'
import ContactView from './views/ContactView.vue'
import ThankYouView from './views/ThankYouView.vue'
import NotFoundView from './views/NotFoundView.vue'
import { categories, services } from './data/services'
import { company } from './data/site'
import './style.css'

const siteName = company.name + ' ' + company.tagline
const defaultDescription = siteName + ' provides furnace repair and installation, AC repair and installation, and air duct cleaning for homes and businesses.'
// Addresses from the earlier site structure, sent to the page that replaced them.
const moved = {
  '/services': '/',
  '/service-areas': '/contact',
  '/services/ac-repair': '/cooling/ac-repair',
  '/services/ac-installation': '/cooling/ac-installation',
  '/services/air-duct-cleaning-sealing': '/air-duct/air-duct-cleaning',
  '/services/indoor-air-quality': '/air-duct/indoor-air-quality',
}

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || (to.hash ? { el: to.hash, top: 100 } : { top: 0 })
  },
  routes: [
    { path: '/', component: HomeView, meta: { title: 'Heating, Cooling & Air Duct Services' } },
    ...categories.map(category => ({ path: category.path, component: CategoryView, meta: { category: category.slug, title: category.title + ' Services', description: category.intro } })),
    ...services.map(service => ({ path: service.path, component: ServiceDetailView, meta: { service: service.slug, title: service.title, description: service.intro } })),
    { path: '/about', component: AboutView, meta: { title: 'About Us' } },
    { path: '/contact', component: ContactView, meta: { title: 'Contact Us' } },
    { path: '/thank-you', component: ThankYouView, meta: { title: 'Request Sent' } },
    ...Object.entries(moved).map(([path, redirect]) => ({ path, redirect })),
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Page Not Found' } },
  ],
})
router.afterEach(to => {
  document.title = to.meta.title + ' | ' + siteName
  const description = document.querySelector('meta[name="description"]')
  if (description) description.content = to.meta.description || defaultDescription
})
createApp(App).use(router).mount('#app')
