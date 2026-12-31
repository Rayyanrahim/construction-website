<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { company } from '../data/site'
import { categories, serviceBySlug } from '../data/services'
import { fieldError, limits } from '../data/contactRules'
const route = useRoute()
const status = ref('idle') // idle, sending, sent or failed
const errorText = ref('')
const website = ref('') // Hidden from people; only bots fill it in.
const form = ref({
  name: '', email: '', phone: '',
  zip: typeof route.query.zip === 'string' ? route.query.zip : '',
  service: serviceBySlug(route.query.service)?.slug || '',
  property: 'Home', message: '',
})
// The fields that are checked, in the order they appear on the page.
const checked = ['name', 'phone', 'email', 'zip', 'message']
// A field's message waits until the person has left the field or pressed Send.
const touched = reactive({})
const errors = computed(() => Object.fromEntries(checked.map(key => [key, fieldError(key, form.value[key])])))
const shown = computed(() => Object.fromEntries(checked.map(key => [key, touched[key] ? errors.value[key] : ''])))
const field = key => ({
  id: 'contact-' + key,
  maxlength: limits[key],
  'aria-invalid': shown.value[key] ? 'true' : undefined,
  'aria-describedby': shown.value[key] ? 'contact-' + key + '-error' : undefined,
  onBlur: () => { touched[key] = true },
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
async function sendRequest() {
  if (status.value === 'sending') return
  for (const key of checked) touched[key] = true
  const firstWrong = checked.find(key => errors.value[key])
  if (firstWrong) {
    status.value = 'idle'
    document.getElementById('contact-' + firstWrong)?.focus()
    return
  }
  status.value = 'sending'
  try {
    const response = await fetch(import.meta.env.VITE_CONTACT_URL || '/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form.value, website: website.value }),
      signal: AbortSignal.timeout(45000),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok || !result.ok) {
      errorText.value = result.error || 'Your request could not be sent.'
      status.value = 'failed'
      return
    }
    status.value = 'sent'
    form.value.message = ''
    // The emptied message is not a mistake, so start over without messages.
    for (const key of checked) touched[key] = false
  } catch {
    errorText.value = 'We could not confirm that your request was sent.'
    status.value = 'failed'
  }
}
function downloadRequest() {
  const url = URL.createObjectURL(new Blob([requestText.value], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'fl-venture-service-request.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>
<template><main id="main"><section class="page-hero image-hero" style="--hero-image: url('/images/thermostat.jpg'); --hero-position: center 45%"><div class="container"><p class="eyebrow">Contact {{ company.name }} {{ company.tagline }}</p><h1>Call, text, or<br />send a request.</h1><p>Tell us what is wrong with your furnace, air conditioner, or ducts. We reply quickly and confirm a visit time with you. For emergencies, call us 24/7.</p></div></section><section class="contact-page section-pad"><div class="container contact-grid">
  <div class="contact-copy"><h2>Phone, text,<br />or email.</h2><div class="contact-direct"><div><span>Call</span><a :href="'tel:' + company.phone">{{ company.phoneDisplay }} ↗</a></div><div><span>Text</span><a :href="'sms:' + company.phone">{{ company.phoneDisplay }} ↗</a></div><div><span>Email</span><a :href="'mailto:' + company.email">{{ company.email }} ↗</a></div></div>
    <div class="hours-box"><h3>24/7 emergency service</h3><p>Heating or cooling breakdown? Our emergency line is open 24/7. Call <a class="inline-link" :href="'tel:' + company.phone">{{ company.phoneDisplay }}</a> and tell us it is urgent.</p></div></div>
  <form id="contact-form" class="contact-form" novalidate @submit.prevent="sendRequest"><h2>Request service</h2><p>Share the problem and your ZIP code. We confirm the visit by phone or text.</p>
    <div class="form-row">
      <div class="field"><label for="contact-name">Full name</label><input v-model="form.name" v-bind="field('name')" autocomplete="name" placeholder="Your name" required /><p v-if="shown.name" id="contact-name-error" class="field-error">{{ shown.name }}</p></div>
      <div class="field"><label for="contact-phone">Phone number</label><input v-model="form.phone" v-bind="field('phone')" type="tel" autocomplete="tel" placeholder="(000) 000-0000" required /><p v-if="shown.phone" id="contact-phone-error" class="field-error">{{ shown.phone }}</p></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="contact-email">Email address</label><input v-model="form.email" v-bind="field('email')" type="email" autocomplete="email" placeholder="you@example.com" required /><p v-if="shown.email" id="contact-email-error" class="field-error">{{ shown.email }}</p></div>
      <div class="field"><label for="contact-zip">ZIP code</label><input v-model="form.zip" v-bind="field('zip')" autocomplete="postal-code" inputmode="numeric" placeholder="e.g. 60601" required /><p v-if="shown.zip" id="contact-zip-error" class="field-error">{{ shown.zip }}</p></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="contact-service">What can we help with?</label><select id="contact-service" v-model="form.service"><option value="">Not sure, help me choose</option><optgroup v-for="category in categories" :key="category.slug" :label="category.title"><option v-for="service in category.services" :key="service.slug" :value="service.slug">{{ service.title }}</option></optgroup></select></div>
      <div class="field"><label for="contact-property">Property type</label><select id="contact-property" v-model="form.property"><option>Home</option><option>Business</option><option>Other</option></select></div>
    </div>
    <div class="field"><label for="contact-message">What is happening?</label><textarea v-model="form.message" v-bind="field('message')" rows="4" placeholder="Describe the problem and when it started." required></textarea><p v-if="shown.message" id="contact-message-error" class="field-error">{{ shown.message }}</p></div>
    <div class="form-trap" aria-hidden="true"><label>Website<input v-model="website" name="website" tabindex="-1" autocomplete="off" /></label></div><button class="button form-submit" type="submit" :disabled="status === 'sending'">{{ status === 'sending' ? 'Sending…' : 'Send request' }} <span aria-hidden="true">↗</span></button><p class="form-note">Form not working, or need a faster answer? Call or text <a class="inline-link" :href="'tel:' + company.phone">{{ company.phoneDisplay }}</a>.</p><div v-if="status === 'sent'" class="request-ready" role="status"><h3>Your request was sent.</h3><p>Thank you. We will contact you by phone or text to confirm the visit.</p></div><div v-if="status === 'failed'" class="request-ready" role="alert"><h3>{{ errorText }}</h3><p>Check the form and try again, or send the request another way.</p><a :href="textDraft" class="text-link">Send as a text message <span aria-hidden="true">↗</span></a><br /><a :href="emailDraft" class="text-link">Send as an email <span aria-hidden="true">↗</span></a><br /><button class="text-link" type="button" @click="downloadRequest">Save request as a text file <span aria-hidden="true">↓</span></button></div></form>
</div></section></main></template>
