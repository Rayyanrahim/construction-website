<script setup>
import { company } from '../data/site'
</script>
<template><section class="contact-band"><div class="container band-inner"><div><p class="eyebrow">Heating or cooling problem?</p><h2>Call us during office hours,<br />or send a request any time.</h2></div><div class="band-actions"><a class="button" :href="'tel:' + company.phone">Call {{ company.phoneDisplay }}</a><RouterLink class="button button-outline" to="/contact">Request service <span aria-hidden="true">↗</span></RouterLink></div></div></section></template>
