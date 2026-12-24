<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { categories } from '../data/services'
import { company, homeFAQs, visitSteps } from '../data/site'
import FAQList from '../components/FAQList.vue'
import ContactBand from '../components/ContactBand.vue'
import FloodButton from '../components/FloodButton.vue'
import SplitHeading from '../components/SplitHeading.vue'

const reasons = [
  { title: 'Certified and experienced', text: 'Our certified technicians bring more than 5 years of hands-on heating and cooling experience to every job.' },
  { title: 'Residential and commercial', text: 'We service family homes and commercial buildings such as shops, offices, and restaurants.' },
  { title: 'Clear pricing', text: 'You get the price before the work starts, and the work starts only when you agree.' },
  { title: '24/7 emergency line', text: 'Heating or cooling breakdown? Call us any time, day or night.' },
]
const serviceTrack = ref(null)
const atStart = ref(true)
const atEnd = ref(false)
const currentService = ref(1)
let trackObserver = null

function updateServicePosition() {
  const track = serviceTrack.value
  if (!track) return
  atStart.value = track.scrollLeft <= 2
  atEnd.value = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2
  const step = track.children[1]?.offsetLeft - track.children[0]?.offsetLeft
  currentService.value = atEnd.value ? categories.length : Math.min(categories.length, Math.round(track.scrollLeft / (step || 1)) + 1)
}

function slideServices(direction) {
  const track = serviceTrack.value
  if (!track || track.children.length < 2) return
  const step = track.children[1].offsetLeft - track.children[0].offsetLeft
  track.scrollBy({ left: direction * step, behavior: still ? 'instant' : 'smooth' })
}

/* ── Scroll-reveal (IntersectionObserver) ── */
let observer = null

/* ── Hero background drifts at half the scroll speed ── */
const heroBg = ref(null)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
let queued = false
function drift() {
  queued = false
  const bg = heroBg.value
  if (!bg) return
  const hero = bg.parentElement.getBoundingClientRect()
  if (hero.bottom < 0 || hero.top > window.innerHeight) return
  bg.style.transform = `translate3d(0, ${(hero.top * -0.5).toFixed(1)}px, 0)`
}
function onScroll() {
  if (queued) return
  queued = true
  requestAnimationFrame(drift)
}

onMounted(() => {
  trackObserver = new ResizeObserver(updateServicePosition)
  trackObserver.observe(serviceTrack.value)
  updateServicePosition()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

  if (!still) {
    drift()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
  }
})
onUnmounted(() => {
  trackObserver?.disconnect()
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <main id="main">

    <!-- ═══ HERO ═══ -->
    <section class="home-hero">
      <div ref="heroBg" class="home-hero-bg" aria-hidden="true">
        <div class="home-hero-photo"></div>
      </div>
      <div class="container">
        <div class="home-hero-text">
          <p class="kicker kicker-light reveal rise">Residential &amp; commercial · 24/7 emergency</p>
          <SplitHeading tag="h1" text="Heating and cooling service." />
          <p class="home-hero-lead reveal rise" style="--delay: .1s">Furnace and AC repair, new installations, and air duct cleaning for homes and businesses. Certified technicians with 5+ years of experience, and a clear price before any work starts.</p>
          <div class="hero-actions reveal rise" style="--delay: .2s">
            <FloodButton to="/contact">Request service</FloodButton>
            <a class="button button-outline" :href="'tel:' + company.phone">Call {{ company.phoneDisplay }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ QUICK SERVICES ═══ -->
    <section class="quick-services reveal fade-up">
      <div class="container quick-grid">
        <RouterLink to="/heating/furnace-repair"><span class="quick-icon" aria-hidden="true">01</span><div><strong>Furnace not heating?</strong><span>Get it diagnosed and repaired.</span></div><b aria-hidden="true">↗</b></RouterLink>
        <RouterLink to="/cooling/ac-repair"><span class="quick-icon" aria-hidden="true">02</span><div><strong>AC not cooling?</strong><span>Find the fault and fix it.</span></div><b aria-hidden="true">↗</b></RouterLink>
        <RouterLink to="/air-duct/air-duct-cleaning"><span class="quick-icon" aria-hidden="true">03</span><div><strong>Dusty vents?</strong><span>Have your air ducts inspected.</span></div><b aria-hidden="true">↗</b></RouterLink>
      </div>
    </section>

    <!-- ═══ SERVICES ═══ -->
    <section id="services" class="home-services">
      <div class="container">
        <div class="home-services-head">
          <div>
            <p class="kicker reveal rise">Our services</p>
            <SplitHeading tag="h2" text="Heating, cooling, and air ducts." />
          </div>
          <div v-if="!(atStart && atEnd)" class="service-slider-controls" role="group" aria-label="Browse services">
            <button class="button service-slider-arrow" type="button" aria-label="Previous services" aria-controls="home-service-slider" :disabled="atStart" @click="slideServices(-1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
            </button>
            <button class="button service-slider-arrow" type="button" aria-label="Next services" aria-controls="home-service-slider" :disabled="atEnd" @click="slideServices(1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <div id="home-service-slider" ref="serviceTrack" class="home-services-grid" role="region" aria-label="Our services" @scroll.passive="updateServicePosition">
          <RouterLink v-for="category in categories" :key="category.slug" :to="category.path" class="photo-card">
            <img :src="category.image" :alt="category.imageAlt" :style="{ objectPosition: category.imagePosition }" loading="lazy" />
            <span class="photo-card-arrow" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4 16 16 4M6.5 4H16v9.5" /></svg>
            </span>
            <div class="photo-card-text">
              <h3>{{ category.title }}</h3>
              <p>{{ category.short }}</p>
            </div>
          </RouterLink>
        </div>
        <div class="service-slider-status">
          <span>Swipe to explore</span>
          <progress :value="currentService" :max="categories.length" aria-label="Service carousel position"></progress>
          <span>{{ currentService }} / {{ categories.length }}</span>
        </div>
      </div>
    </section>

    <!-- ═══ WHY CHOOSE US ═══ -->
    <section class="section-pad" aria-labelledby="why-heading">
      <div class="container">
        <div class="section-heading reveal fade-up">
          <div>
            <p class="kicker">Why choose us</p>
            <h2 id="why-heading">Experienced technicians<br />you can rely on.</h2>
          </div>
          <RouterLink class="text-link" to="/about">About us <span aria-hidden="true">↗</span></RouterLink>
        </div>
        <div class="process-grid four reveal fade-up delay-1">
          <article v-for="(reason, i) in reasons" :key="reason.title"><span>0{{ i + 1 }}</span><h3>{{ reason.title }}</h3><p>{{ reason.text }}</p></article>
        </div>
      </div>
    </section>

    <!-- ═══ HOW A VISIT WORKS ═══ -->
    <section class="work-section soft-section section-pad" aria-labelledby="work-heading">
      <div class="container">
        <div class="work-heading-row reveal fade-up">
          <div>
            <p class="kicker">The way we work</p>
            <h2 id="work-heading">What to expect<br />from your service visit.</h2>
          </div>
          <p>We inspect the system, explain your options, and agree on the price with you before getting started.</p>
        </div>
        <div class="work-layout">
          <div class="work-visual reveal fade-right">
            <img class="work-photo" src="/images/gauge-check.jpg" alt="Technician reading a refrigerant gauge set beside an air conditioning unit" loading="lazy" width="900" height="1100" />
          </div>
          <div class="work-details reveal fade-up delay-1">
            <ol class="work-steps">
              <li v-for="(step, i) in visitSteps" :key="step.title">
                <span class="work-step-number" aria-hidden="true">0{{ i + 1 }}</span>
                <div><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ 24/7 EMERGENCY ═══ -->
    <section class="comfort-section section-pad" aria-labelledby="comfort-heading">
      <div class="container">
        <div class="comfort-layout">
          <div class="comfort-copy reveal fade-up">
            <p class="kicker kicker-light">24/7 emergency service</p>
            <h2 id="comfort-heading">Heating or cooling out?<br />Call us first.</h2>
            <p>Call any time, day or night. Breakdowns get priority and we arrange the earliest visit we can.</p>
            <div class="comfort-cards">
              <a :href="'tel:' + company.phone" class="comfort-card">
                <h3>Emergency repairs</h3>
                <p>Tell us it is an emergency when you call and a technician is sent out as early as possible.</p>
                <span class="comfort-card-link">{{ company.phoneDisplay }} <b aria-hidden="true">↗</b></span>
              </a>
              <RouterLink to="/contact" class="comfort-card">
                <h3>Book a service visit</h3>
                <p>Share your address and the service you need, and we will schedule a time that suits you.</p>
                <span class="comfort-card-link">Contact us <b aria-hidden="true">↗</b></span>
              </RouterLink>
            </div>
          </div>
          <div class="comfort-visual reveal fade-up delay-1">
            <img src="/images/technician-gauges.jpg" alt="Technician connecting a digital gauge to a cooling system" loading="lazy" width="900" height="1000" />
          </div>
        </div>
        <div class="comfort-footer reveal fade-up">
          <div><strong>Need help now?</strong><p>Call {{ company.phoneDisplay }}. Our emergency line is open 24/7.</p></div>
          <div class="hero-actions"><a class="button" :href="'tel:' + company.phone">Call now</a><a class="button button-outline" :href="'sms:' + company.phone">Send a text</a></div>
        </div>
      </div>
    </section>

    <!-- ═══ FAQ ═══ -->
    <section class="section-pad home-faq" aria-labelledby="faq-heading">
      <div class="container home-faq-layout">
        <div class="faq-intro reveal fade-up">
          <p class="kicker">Frequently asked questions</p>
          <h2 id="faq-heading">Before you<br />book a service.</h2>
          <p class="muted">Answers about urgent calls, pricing, and the areas we cover.</p>
          <RouterLink class="text-link" to="/contact">Ask us a question <span aria-hidden="true">↗</span></RouterLink>
        </div>
        <div class="home-faq-questions reveal fade-up delay-1">
          <FAQList :items="homeFAQs" />
        </div>
      </div>
    </section>

    <!-- ═══ CTA BAND ═══ -->
    <div class="reveal fade-up">
      <ContactBand />
    </div>

  </main>
</template>

<style scoped>
.work-heading-row { display: flex; align-items: end; justify-content: space-between; gap: 60px; margin-bottom: 48px; }
.work-heading-row h2 { margin-bottom: 0; }
.work-heading-row > p { max-width: 370px; margin: 0 0 4px; color: var(--muted); font-size: 16px; }
.work-layout { display: grid; grid-template-columns: 1fr 1.08fr; gap: 80px; align-items: start; }
.work-visual { min-width: 0; }
.work-photo { width: 100%; height: 570px; object-fit: cover; object-position: 48% center; border-radius: var(--radius); }
.work-steps { list-style: none; padding: 0; margin: 0 0 20px; border-top: 1px solid var(--line); }
.work-steps li { display: grid; grid-template-columns: 36px 1fr; gap: 20px; padding-block: 25px; border-bottom: 1px solid var(--line); }
.work-step-number { padding-top: 3px; color: var(--accent-text); font-size: 14px; font-weight: 500; font-variant-numeric: tabular-nums; }
.work-steps h3 { font-size: 21px; margin: 0 0 9px; letter-spacing: -.02em; }
.work-steps p { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.7; }
.work-details > .text-link { margin-left: 56px; }
.comfort-section { background: var(--navy); color: white; }
.comfort-layout { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 64px; }
.comfort-copy > p:not(.kicker) { max-width: 455px; margin-bottom: 32px; color: #d5e0e8; font-size: 16px; }
.comfort-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
.comfort-card { display: flex; flex-direction: column; align-items: start; padding-block: 24px 0; border-top: 1px solid #ffffff40; }
.comfort-card h3 { margin: 0 0 12px; font-size: 20px; letter-spacing: -.02em; }
.comfort-card p { color: #d5e0e8; font-size: 14px; line-height: 1.7; margin-bottom: 24px; }
.comfort-card-link { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: auto; font-size: 13px; font-weight: 600; }
.comfort-card-link b { color: var(--orange); font-size: 20px; font-weight: 400; }
.comfort-card:hover .comfort-card-link { text-decoration: underline; text-underline-offset: 5px; }
.comfort-visual { align-self: stretch; min-height: 470px; }
.comfort-visual > img { height: 100%; width: 100%; max-height: 560px; object-fit: cover; border-radius: var(--radius); }
.comfort-footer { display: flex; align-items: center; justify-content: space-between; gap: 30px; padding-top: 32px; margin-top: 48px; border-top: 1px solid #ffffff40; }
.comfort-footer strong { font-size: 20px; font-weight: 600; }
.comfort-footer p { margin: 8px 0 0; color: #d5e0e8; font-size: 14px; }
.comfort-footer .button { flex-shrink: 0; }
.home-faq { background: var(--soft); }
.home-faq-layout { display: grid; grid-template-columns: .8fr 1.2fr; gap: 80px; align-items: start; }
.faq-intro > .muted { max-width: 340px; font-size: 16px; margin-bottom: 20px; }
.faq-booking-note { margin: 24px 0 0; color: var(--muted); font-size: 13px; line-height: 1.7; }
@media (max-width: 1050px) {
  .work-layout, .comfort-layout, .home-faq-layout { gap: 40px; }
  .work-heading-row { gap: 35px; }
  .work-heading-row > p { max-width: 330px; }
  .work-photo { height: 610px; }
  .comfort-cards { gap: 20px; }
}
@media (max-width: 760px) {
  .work-heading-row { display: block; margin-bottom: 32px; }
  .work-heading-row > p { max-width: 520px; margin: 22px 0 0; }
  .work-layout, .comfort-layout, .home-faq-layout { grid-template-columns: 1fr; gap: 32px; }
  .work-photo { height: 420px; object-position: center 45%; }
  .work-steps li { padding-block: 22px; }
  .comfort-visual { min-height: 0; }
  .comfort-visual > img { height: 340px; }
  .comfort-footer { align-items: start; flex-direction: column; gap: 24px; margin-top: 32px; padding-top: 28px; }
}
@media (max-width: 440px) {
  .work-photo { height: 360px; }
  .work-steps li { grid-template-columns: 28px 1fr; gap: 14px; }
  .work-steps h3 { font-size: 19px; }
  .work-details > .text-link { margin-left: 42px; }
  .comfort-cards { grid-template-columns: 1fr; gap: 24px; }
  .comfort-visual > img { height: 280px; }
}
/* ─── Scroll-reveal animations ─── */
.reveal {
  opacity: 0;
  transition:
    opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}
.reveal.visible { opacity: 1; transform: none; }

.fade-up         { transform: translateY(32px); }
.fade-right      { transform: translateX(-32px); }

.delay-1 { transition-delay: 0.15s; }
.delay-2 { transition-delay: 0.28s; }

/* Hero and services: rise by the element's own height while fading in. */
.reveal.rise { transition: none; }
.reveal.rise.visible { animation: rise 1.25s ease var(--delay, 0s) both; }
@keyframes rise {
  from { opacity: 0; transform: translate3d(0, 100%, 0); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
  .reveal.rise.visible { animation: none; }
}
</style>
