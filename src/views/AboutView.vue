<script setup>
import ContactBand from '../components/ContactBand.vue'
import VisitSteps from '../components/VisitSteps.vue'
import { company } from '../data/site'
const commitments = [
  { title: 'The price comes first', text: 'You see the cost of the repair or installation before we pick up a tool.' },
  { title: 'Repair or replace', text: 'If a repair is enough, we say so. If replacement makes more sense, we show you why.' },
  { title: 'Careful, clean work', text: 'We protect the area we work in and leave it the way we found it.' },
  { title: 'A confirmed visit time', text: 'We agree a time with you by phone or text before the technician sets out.' },
]
</script>
<template><main id="main">
  <section class="page-hero image-hero" style="--hero-image: url('/images/hvac-service.jpg'); --hero-position: center 48%"><div class="container"><p class="eyebrow">About {{ company.name }} {{ company.tagline }}</p><h1>Heating, cooling, and<br />air duct service.</h1><p>We repair and install furnaces and air conditioners, and clean air ducts, for homes and businesses in {{ company.region }}.</p></div></section>
  <section class="section-pad"><div class="container about-grid"><img class="about-full-photo" src="/images/hvac-installation.jpg" alt="Technician inspecting an outdoor air conditioning unit beside a house" width="1400" height="933" /><div class="about-copy"><p class="eyebrow">Who we are</p><h2>How we handle<br />a job.</h2><p>We start by listening to what you have noticed, then inspect the system to find the cause.</p><p>After that we explain what we found, give you the price, and wait for your decision.</p><ul class="check-list"><li>Furnace repair and installation</li><li>AC repair and installation</li><li>Air duct cleaning and indoor air quality</li></ul></div></div></section>
  <section class="soft-section section-pad"><div class="container"><div class="section-heading"><div><p class="eyebrow">Our commitments</p><h2>Why people call us.</h2></div></div><div class="process-grid four"><article v-for="(item, i) in commitments" :key="item.title"><span>0{{ i + 1 }}</span><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article></div></div></section>
  <section class="section-pad"><div class="container coverage-grid"><div><p class="eyebrow">Where we work</p><h2>{{ company.region }}.</h2><p class="muted">Give us your address when you call, text, or send the form, and we will confirm the visit. We are not a 24/7 service; messages received after hours are answered the next working day.</p><RouterLink class="text-link" to="/contact">Contact us <span aria-hidden="true">↗</span></RouterLink></div><div class="region-list"><div><span>01</span><h3>Chicago</h3><p>Furnace, AC, and air duct service across the city.</p></div><div><span>02</span><h3>Surrounding suburbs</h3><p>Homes and businesses in the suburbs around Chicago.</p></div></div></div></section>
  <VisitSteps title="From first call to finished job." />
  <ContactBand />
</main></template>
