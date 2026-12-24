<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { services, categoryBySlug, serviceBySlug } from '../data/services'
import { company } from '../data/site'
import ServiceCard from '../components/ServiceCard.vue'
import FAQList from '../components/FAQList.vue'
import VisitSteps from '../components/VisitSteps.vue'
import ContactBand from '../components/ContactBand.vue'
const route = useRoute()
const service = computed(() => serviceBySlug(route.meta.service))
const category = computed(() => categoryBySlug(service.value?.category))
// The sister service first, then one from each other group.
const related = computed(() => [
  ...services.filter(s => s.category === service.value.category && s.slug !== service.value.slug),
  ...services.filter(s => s.category !== service.value.category && s.path.match(/repair|cleaning/)),
].slice(0, 3))
const faqs = computed(() => [...service.value.faqs, { q: 'How do I arrange a visit?', a: 'Call or text us, or send the contact form at any time. For emergencies, our phone line is open 24/7. We confirm the visit time with you; sending the form does not book an appointment on its own.' }])
</script>
<template><main v-if="service" id="main">
  <section class="detail-hero image-hero" :style="{ '--hero-image': 'url(' + service.image + ')', '--hero-position': service.imagePosition }"><div class="container"><div class="breadcrumbs"><RouterLink to="/">Home</RouterLink><span>/</span><RouterLink :to="category.path">{{ category.title }}</RouterLink><span>/</span><span>{{ service.title }}</span></div><div class="detail-hero-copy"><p class="eyebrow">{{ service.label }}</p><h1>{{ service.title }}</h1><p class="lead">{{ service.intro }}</p><div class="hero-actions"><RouterLink :to="{ path: '/contact', query: { service: service.slug } }" class="button">Request this service <span aria-hidden="true">↗</span></RouterLink><a class="button button-outline" :href="'tel:' + company.phone">Call {{ company.phoneDisplay }}</a></div></div></div></section>
  <section class="section-pad"><div class="container information-grid"><div><p class="eyebrow">What the service includes</p><h2>What’s included<br />in your service.</h2><p class="muted">The exact work depends on your equipment and what we find. You get the price and the plan before anything starts.</p></div><ul class="lined-list"><li v-for="item in service.includes" :key="item"><span aria-hidden="true">✓</span>{{ item }}</li></ul></div></section>
  <section class="soft-section section-pad"><div class="container information-grid"><div><p class="eyebrow">When to call</p><h2>When to schedule<br />a visit.</h2></div><ul class="lined-list"><li v-for="sign in service.signs" :key="sign"><span aria-hidden="true">→</span>{{ sign }}</li></ul></div></section>
  <VisitSteps class="plain-section" />
  <section class="soft-section section-pad"><div class="container faq-grid"><div><p class="eyebrow">Frequently asked questions</p><h2>Before you<br />book a service.</h2></div><FAQList :items="faqs" /></div></section>
  <section class="section-pad"><div class="container"><div class="section-heading"><h2>Related services</h2><RouterLink :to="category.path" class="text-link">All {{ category.title.toLowerCase() }} services <span aria-hidden="true">↗</span></RouterLink></div><div class="service-grid"><ServiceCard image v-for="item in related" :key="item.slug" :service="item" /></div></div></section>
  <ContactBand />
</main></template>
