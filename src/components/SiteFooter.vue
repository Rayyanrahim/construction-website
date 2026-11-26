<script setup>
import BrandLogo from './BrandLogo.vue'
import { company } from '../data/site'
import { categories } from '../data/services'
</script>
<template>
  <footer class="site-footer"><div class="container footer-grid">
    <div class="footer-intro"><BrandLogo /><p>Heating, cooling, and air duct service<br />for homes and businesses.</p><span class="footer-location">Serving {{ company.region }}.</span></div>
    <div class="footer-column"><h2>Our services</h2><RouterLink v-for="category in categories" :key="category.slug" :to="category.path">{{ category.title }}</RouterLink></div>
    <div class="footer-column"><h2>Company</h2><RouterLink to="/">Home</RouterLink><RouterLink to="/about">About us</RouterLink><RouterLink to="/contact">Contact us</RouterLink></div>
    <div class="footer-column"><h2>Call or text</h2><a :href="'tel:' + company.phone">{{ company.phoneDisplay }}</a><a :href="'sms:' + company.phone">Send us a text</a><a :href="'mailto:' + company.email">{{ company.email }}</a><small class="sample-note">Sample phone, email, and address. Replace before launch.</small></div>
  </div><div class="container footer-bottom"><span>© {{ new Date().getFullYear() }} {{ company.name }} {{ company.tagline }}.</span><span>Furnace · Air conditioning · Air ducts</span></div></footer>
</template>
