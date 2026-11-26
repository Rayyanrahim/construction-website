<script setup>
import { company } from '../data/site'
</script>

<template>
  <RouterLink class="brand" to="/" :aria-label="company.name + ' ' + company.tagline + ' home'">
    <img class="brand-symbol" src="/brand-symbol.svg" alt="" width="48" height="48" />
    <span><strong>{{ company.name }}</strong><small>{{ company.tagline }}</small></span>
  </RouterLink>
</template>
