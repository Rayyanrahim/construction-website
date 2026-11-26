<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { categoryBySlug } from '../data/services'
import { company } from '../data/site'
import ServiceCard from '../components/ServiceCard.vue'
import FAQList from '../components/FAQList.vue'
import VisitSteps from '../components/VisitSteps.vue'
import ContactBand from '../components/ContactBand.vue'
const route = useRoute()
const category = computed(() => categoryBySlug(route.meta.category))
</script>
<template><main v-if="category" id="main">
  <section class="detail-hero image-hero" :style="{ '--hero-image': 'url(' + category.image + ')', '--hero-position': category.imagePosition }"><div class="container"><div class="breadcrumbs"><RouterLink to="/">Home</RouterLink><span>/</span><span>{{ category.title }}</span></div><div class="detail-hero-copy"><p class="eyebrow">{{ category.label }}</p><h1>{{ category.heroTitle }}</h1><p class="lead">{{ category.intro }}</p><div class="hero-actions"><RouterLink :to="{ path: '/contact', query: { service: category.services[0].slug } }" class="button">Request {{ category.title.toLowerCase() }} service <span aria-hidden="true">↗</span></RouterLink><a class="button button-outline" :href="'tel:' + company.phone">Call {{ company.phoneDisplay }}</a></div></div></div></section>
  <section class="section-pad"><div class="container"><div class="section-heading"><div><p class="eyebrow">What we do</p><h2>{{ category.servicesTitle }}</h2></div></div><div class="service-grid two"><ServiceCard image v-for="service in category.services" :key="service.slug" :service="service" /></div></div></section>
  <section class="soft-section section-pad"><div class="container information-grid"><div><p class="eyebrow">When to call</p><h2>{{ category.signsTitle }}</h2><div class="note-box"><strong>{{ category.note.title }}</strong><p>{{ category.note.text }}</p></div></div><ul class="lined-list"><li v-for="sign in category.signs" :key="sign"><span aria-hidden="true">→</span>{{ sign }}</li></ul></div></section>
  <VisitSteps :title="'How a' + (category.slug === 'air-duct' ? 'n air duct' : ' ' + category.title.toLowerCase()) + ' visit works.'" class="plain-section" />
  <section v-if="category.replace" class="soft-section section-pad"><div class="container"><div class="section-heading"><div><p class="eyebrow">Repair or replace</p><h2>{{ category.replaceTitle }}</h2></div></div><div class="process-grid four"><article v-for="(item, i) in category.replace" :key="item.title"><span>0{{ i + 1 }}</span><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article></div></div></section>
  <section class="section-pad"><div class="container faq-grid"><div><p class="eyebrow">Frequently asked questions</p><h2>Common {{ category.title.toLowerCase() }}<br />questions.</h2></div><FAQList :items="category.faqs" /></div></section>
  <ContactBand />
</main></template>
