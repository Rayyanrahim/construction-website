<script setup>
import { onMounted, onUnmounted } from 'vue'
import { company } from '../data/site'
import FloodButton from '../components/FloodButton.vue'

// People only arrive here after sending a request, so ask search engines not to list this page.
let robots = null
onMounted(() => {
  robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex'
  document.head.append(robots)
})
onUnmounted(() => robots?.remove())
</script>

<template>
  <main id="main" class="thanks-page">
    <div class="container">
      <p class="thanks-mark rise" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></p>
      <p class="kicker rise">Thank you</p>
      <h1 class="rise" style="--delay: .08s">Your request was sent.</h1>
      <p class="thanks-text rise" style="--delay: .16s">We will contact you by phone or text to confirm the visit.</p>
      <div class="thanks-actions rise" style="--delay: .24s">
        <FloodButton to="/">Back to home</FloodButton>
      </div>
      <p class="thanks-urgent rise" style="--delay: .32s">Heating or cooling emergency? Call <a class="inline-link" :href="'tel:' + company.phone">{{ company.phoneDisplay }}</a>. Our line is open 24/7.</p>
    </div>
  </main>
</template>

<style scoped>
.thanks-page { padding: 96px 0 110px; background: var(--soft); color: var(--navy); text-align: center; }
.thanks-mark { display: grid; place-items: center; width: 72px; height: 72px; margin: 0 auto 30px; border-radius: 50%; background: var(--navy); }
.thanks-mark svg { width: 34px; height: 34px; fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.thanks-page .kicker { width: fit-content; margin-inline: auto; }
.thanks-page h1 { text-wrap: balance; margin: 0 0 16px; font-size: clamp(34px, 4.2vw, 56px); font-weight: 700; line-height: 1.15; letter-spacing: -.03em; }
.thanks-text { max-width: 520px; margin: 0 auto 30px; color: var(--muted); font-size: 17px; line-height: 1.6; }
.thanks-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
.thanks-urgent { max-width: 620px; margin: 48px auto 0; padding-top: 26px; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; line-height: 1.7; }
.thanks-urgent a { color: var(--navy); font-weight: 600; white-space: nowrap; }

.rise { animation: rise .9s ease var(--delay, 0s) both; }
@keyframes rise {
  from { opacity: 0; transform: translate3d(0, 30px, 0); }
  to { opacity: 1; transform: none; }
}

@media (max-width: 700px) {
  .thanks-page { padding: 60px 0 70px; }
  .thanks-mark { width: 62px; height: 62px; margin-bottom: 24px; }
  .thanks-text { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .rise { animation: none; }
}
</style>
