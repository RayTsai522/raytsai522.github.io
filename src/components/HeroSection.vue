<script setup lang="ts">
import { tripOverview } from '@/data/tripOverview'
import HeroWinterMagazineIllustration from '@/components/illustrations/HeroWinterMagazineIllustration.vue'
import HeroCountdownBoard from '@/components/HeroCountdownBoard.vue'
</script>

<template>
  <section id="overview" class="hero-section">
    <div class="editorial-container">
      <!-- Magazine Masthead Header -->
      <div class="masthead-meta">
        <span class="meta-tag">{{ tripOverview.edition }}</span>
        <span class="meta-divider">—</span>
        <span class="meta-location">{{ tripOverview.destination }}</span>
        <span class="meta-divider">—</span>
        <span class="meta-dates">{{ tripOverview.dateRange }}</span>
      </div>

      <div class="hero-grid">
        <!-- Title & Editorial Story Column -->
        <div class="hero-content">
          <h1 class="hero-main-title">
            <span class="title-sub">SAPPORO JOURNAL</span>
            <span class="title-main">札幌冬日散策特刊</span>
          </h1>

          <p class="hero-lead-quote">
            「踏入北國清冽的冬日空氣中，琥珀色的街燈倒映在初落的白雪上。在六天五夜的銀白旅程裡，我們在粉雪、運河燈火與熱氣蒸騰的北國盛宴間，以最溫潤的節奏漫步生活。」
          </p>

          <!-- Key Trip Metrics -->
          <div class="meta-pills">
            <div class="meta-pill">
              <span class="pill-label">天數</span>
              <span class="pill-value">{{ tripOverview.totalDuration }}</span>
            </div>
            <div class="meta-pill">
              <span class="pill-label">同行</span>
              <span class="pill-value">{{ tripOverview.travelersCount }} 位成人</span>
            </div>
            <div class="meta-pill">
              <span class="pill-label">氣候</span>
              <span class="pill-value">{{ tripOverview.temperature }}</span>
            </div>
            <div class="meta-pill">
              <span class="pill-label">季節</span>
              <span class="pill-value">{{ tripOverview.season }}</span>
            </div>
          </div>

          <!-- Countdown Board Subcomponent -->
          <HeroCountdownBoard />
        </div>

        <!-- Cover Illustration Column (Polaroid / Magazine Art Frame) -->
        <div class="hero-art-col">
          <div class="polaroid-card">
            <HeroWinterMagazineIllustration />
            <div class="polaroid-caption">
              <span class="caption-fig">Cover Illustration</span>
              <span class="caption-text">Teine Powder Peak & Otaru Canal Twilight / Vol. 01</span>
            </div>
          </div>

          <!-- Special Events Callout -->
          <div class="events-note">
            <span class="events-title">本季限定慶典</span>
            <ul class="events-list">
              <li v-for="(evt, idx) in tripOverview.specialEvents" :key="idx">
                <span class="event-bullet">✦</span>
                <span class="event-text">{{ evt }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: 3.5rem;
  padding-bottom: 4.5rem;
  border-bottom: 1px solid var(--color-mist-border);
}

@media (min-width: 768px) {
  .hero-section {
    padding-top: 5rem;
    padding-bottom: 6rem;
  }
}

.masthead-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  color: var(--color-mist-text);
  text-transform: uppercase;
}

.meta-tag {
  color: var(--color-morandi-main);
  font-weight: 600;
}

.meta-divider {
  opacity: 0.5;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

@media (min-width: 900px) {
  .hero-grid {
    grid-template-columns: 1.15fr 1fr;
    gap: 4rem;
  }
}

.hero-main-title {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 1.5rem;
}

.title-sub {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  letter-spacing: 0.25em;
  color: var(--color-morandi-main);
  font-weight: 600;
}

.title-main {
  font-size: 2.4rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-charcoal-main);
}

@media (min-width: 768px) {
  .title-main {
    font-size: 3.25rem;
  }
}

.hero-lead-quote {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-style: italic;
  line-height: 1.9;
  color: var(--color-charcoal-light);
  margin-bottom: 2rem;
  border-left: 2px solid var(--color-morandi-main);
  padding-left: 1.25rem;
}

.meta-pills {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-bottom: 2.25rem;
}

@media (min-width: 480px) {
  .meta-pills {
    grid-template-columns: repeat(4, 1fr);
  }
}

.meta-pill {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.pill-label {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-mist-text);
  text-transform: uppercase;
}

.pill-value {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
}

.hero-art-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.polaroid-caption {
  margin-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.caption-fig {
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-morandi-main);
  font-weight: 600;
}

.caption-text {
  font-family: var(--font-serif);
  font-size: 0.88rem;
  font-style: italic;
  color: var(--color-charcoal-light);
}

.events-note {
  background-color: var(--color-cream-pure);
  border: 1px dashed var(--color-mist-border);
  padding: 1.1rem 1.25rem;
  border-radius: var(--radius-sm);
}

.events-title {
  display: block;
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-morandi-dark);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.events-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.events-list li {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--color-charcoal-light);
  line-height: 1.5;
}

.event-bullet {
  color: var(--color-amber-gold);
  font-size: 0.7rem;
}
</style>
