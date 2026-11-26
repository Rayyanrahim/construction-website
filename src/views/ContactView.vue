<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { company } from '../data/site'
import { categories, serviceBySlug } from '../data/services'
const route = useRoute()
const prepared = ref(false)
const form = ref({
  name: '', email: '', phone: '',
  zip: typeof route.query.zip === 'string' ? route.query.zip : '',
  service: serviceBySlug(route.query.service)?.slug || '',
  property: 'Home', message: '',
})
const requestText = computed(() => [
  'Service request — ' + company.name + ' ' + company.tagline,
  'Name: ' + form.value.name,
  'Email: ' + form.value.email,
  'Phone: ' + form.value.phone,
  'ZIP code: ' + form.value.zip,
  'Property: ' + form.value.property,
  'Service: ' + (serviceBySlug(form.value.service)?.title || 'Help choosing a service'),
  '', form.value.message,
].join('\n'))
const emailDraft = computed(() => 'mailto:' + company.email + '?subject=' + encodeURIComponent('Service request from ' + form.value.name) + '&body=' + encodeURIComponent(requestText.value))
const textDraft = computed(() => 'sms:' + company.phone + '?body=' + encodeURIComponent(requestText.value))
function downloadRequest() {
  const url = URL.createObjectURL(new Blob([requestText.value], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'fl-venture-service-request.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>
<template><main id="main"><section class="page-hero image-hero" style="--hero-image: url('/images/thermostat.jpg'); --hero-position: center 45%"><div class="container"><p class="eyebrow">Contact {{ company.name }} {{ company.tagline }}</p><h1>Call, text, or<br />send a request.</h1><p>Tell us what is wrong with your furnace, air conditioner, or ducts. We reply during office hours and confirm a visit time with you.</p></div></section><section class="contact-page section-pad"><div class="container contact-grid">
  <div class="contact-copy"><h2>Phone, text,<br />or email.</h2><div class="contact-direct"><div><span>Call</span><a :href="'tel:' + company.phone">{{ company.phoneDisplay }} ↗</a></div><div><span>Text</span><a :href="'sms:' + company.phone">{{ company.phoneDisplay }} ↗</a></div><div><span>Email</span><a :href="'mailto:' + company.email">{{ company.email }} ↗</a></div></div>
    <div class="hours-box"><h3>Office hours</h3><dl><template v-for="row in company.hours" :key="row.days"><dt>{{ row.days }}</dt><dd>{{ row.time }}</dd></template></dl><p>We are not a 24/7 service. Calls, texts, and forms received after hours are answered the next working day.</p></div></div>
  <form id="contact-form" class="contact-form" @submit.prevent="prepared = true"><h2>Request service</h2><p>Share the problem and your ZIP code. We confirm the visit by phone or text.</p><div class="form-row"><label>Full name<input v-model="form.name" autocomplete="name" placeholder="Your name" required /></label><label>Phone number<input v-model="form.phone" type="tel" autocomplete="tel" placeholder="(000) 000-0000" required /></label></div><div class="form-row"><label>Email address<input v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" required /></label><label>ZIP code<input v-model="form.zip" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" title="Enter a valid US ZIP code." placeholder="e.g. 60601" required /></label></div><div class="form-row"><label>What can we help with?<select v-model="form.service"><option value="">Not sure, help me choose</option><optgroup v-for="category in categories" :key="category.slug" :label="category.title"><option v-for="service in category.services" :key="service.slug" :value="service.slug">{{ service.title }}</option></optgroup></select></label><label>Property type<select v-model="form.property"><option>Home</option><option>Business</option><option>Other</option></select></label></div><label>What is happening?<textarea v-model="form.message" rows="4" placeholder="Describe the problem and when it started." required></textarea></label><button class="button form-submit" type="submit">Prepare request <span aria-hidden="true">↗</span></button><p class="form-note">Form not working, or need a faster answer? Call or text <a class="inline-link" :href="'tel:' + company.phone">{{ company.phoneDisplay }}</a> during office hours.</p><div v-if="prepared" class="request-ready" role="status"><h3>Your request is ready to send.</h3><p>Nothing has been sent yet. Choose how to send it: as a text message, as an email, or save a copy.</p><a :href="textDraft" class="text-link">Send as a text message <span aria-hidden="true">↗</span></a><br /><a :href="emailDraft" class="text-link">Send as an email <span aria-hidden="true">↗</span></a><br /><button class="text-link" type="button" @click="downloadRequest">Save request as a text file <span aria-hidden="true">↓</span></button></div></form>
</div></section></main></template>
