<script setup>
import { visitSteps } from '../data/site'
defineProps({ title: { type: String, default: 'How a service visit works.' } })
</script>
<template><section class="soft-section section-pad"><div class="container"><div class="section-heading"><div><p class="eyebrow">What to expect</p><h2>{{ title }}</h2></div></div><div class="process-grid four"><article v-for="(step, i) in visitSteps" :key="step.title"><span>0{{ i + 1 }}</span><h3>{{ step.title }}</h3><p>{{ step.text }}</p></article></div></div></section></template>
