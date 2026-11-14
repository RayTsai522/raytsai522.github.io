<script setup lang="ts">
import { ref, computed } from 'vue'
import { daysData } from '@/data/daysData'
import type { DayPlan } from '@/types/itinerary'
import ItineraryMilestoneCard from '@/components/ItineraryMilestoneCard.vue'
import TransitStrategyBox from '@/components/TransitStrategyBox.vue'
import SapporoTvTowerIllustration from '@/components/illustrations/SapporoTvTowerIllustration.vue'
import OtaruGasLampIllustration from '@/components/illustrations/OtaruGasLampIllustration.vue'
import TeineSkiIllustration from '@/components/illustrations/TeineSkiIllustration.vue'
import RapidAirportTrainIllustration from '@/components/illustrations/RapidAirportTrainIllustration.vue'

const activeDayIndex = ref(0)

const activeDay = computed<DayPlan>(() => {
  const selected = daysData[activeDayIndex.value]
  if (selected) return selected
  const first = daysData[0]
  if (first) return first
  throw new Error('No itinerary data available')
})

const getThemeShort = (themeZh: string): string => {
  const parts = themeZh.split('｜')
  return (parts[0] || themeZh).trim()
}

const getStayShort = (name: string): string => {
  const parts = name.split('(')
  return (parts[0] || name).trim()
}

const selectDay = (index: number) => {
  activeDayIndex.value = index
}
</script>

<template>
  <section id="itinerary" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">DAILY ITINERARY</span>
        <h2 class="section-title">每日散策行事曆</h2>
        <p class="section-subtitle">
          「以日光為度量，踏雪慢行。點選切換日期，展開當日動線與生活軌跡。」
        </p>
      </div>

      <!-- Date Switcher Tab Bar -->
      <div class="date-tabs-nav" role="tablist" aria-label="行程日期選擇">
        <button
          v-for="(dayItem, idx) in daysData"
          :key="dayItem.day"
          type="button"
          role="tab"
          :aria-selected="activeDayIndex === idx"
          class="date-tab-btn"
          :class="{ 'tab-active': activeDayIndex === idx }"
          @click="selectDay(idx)"
        >
          <span class="tab-day-no">DAY 0{{ dayItem.day }}</span>
          <span class="tab-date">{{ dayItem.date.slice(5) }}</span>
          <span class="tab-theme">{{ getThemeShort(dayItem.themeZh) }}</span>
        </button>
      </div>

      <!-- Active Day Animated Content Container -->
      <div :key="activeDay.day" class="day-content-wrapper anim-bounce-in">
        <!-- Day Banner Header -->
        <div class="day-hero-banner">
          <div class="day-title-block">
            <div class="day-badge-row">
              <span class="day-badge">DAY 0{{ activeDay.day }} · {{ activeDay.weekday }}</span>
              <span class="stay-badge">旅宿：{{ getStayShort(activeDay.accommodationName) }}</span>
            </div>
            <h3 class="day-theme-zh">{{ activeDay.themeZh }}</h3>
            <h4 class="day-theme-en">{{ activeDay.themeEn }}</h4>
            <p class="day-quote">「{{ activeDay.quote }}」</p>
          </div>

          <!-- Day Featured Illustration in Polaroid Frame -->
          <div class="day-art-polaroid polaroid-card">
            <SapporoTvTowerIllustration v-if="activeDay.day === 1" />
            <OtaruGasLampIllustration v-else-if="activeDay.day === 2" />
            <TeineSkiIllustration v-else-if="activeDay.day >= 3 && activeDay.day <= 5" />
            <RapidAirportTrainIllustration v-else />

            <div class="day-art-caption">
              <span class="art-tag">Editorial Feature</span>
              <span v-if="activeDay.day === 1" class="art-title">大通公園白色燈樹節與電視塔</span>
              <span v-else-if="activeDay.day === 2" class="art-title"
                >小樽百年運河與 63 盞煤氣燈</span
              >
              <span v-else-if="activeDay.day >= 3 && activeDay.day <= 5" class="art-title"
                >手稻山奧林匹亞粉雪與夜間雪道</span
              >
              <span v-else class="art-title">琴似直通新千歲機場神級直達車</span>
            </div>
          </div>
        </div>

        <!-- Transit Strategy Box Subcomponent -->
        <TransitStrategyBox
          v-if="activeDay.transitNotes && activeDay.transitNotes.length > 0"
          :transit-notes="activeDay.transitNotes"
        />

        <!-- Timeline Section -->
        <div class="timeline-container">
          <div class="timeline-track"></div>
          <ItineraryMilestoneCard
            v-for="(item, mIdx) in activeDay.milestones"
            :key="item.id"
            :milestone="item"
            :index="mIdx"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.date-tabs-nav {
  display: flex;
  overflow-x: auto;
  gap: 0.65rem;
  padding-bottom: 1rem;
  margin-bottom: 2.5rem;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.date-tab-btn {
  flex: 0 0 auto;
  scroll-snap-align: start;
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1.15rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  min-width: 125px;
  text-align: left;
}

.date-tab-btn:hover {
  border-color: var(--color-morandi-main);
  background-color: var(--color-cream-warm);
}

.tab-active {
  border-color: var(--color-morandi-dark);
  background-color: var(--color-morandi-dark);
  color: var(--color-cream-pure);
  box-shadow: 0 4px 14px rgba(62, 81, 94, 0.18);
}

.tab-day-no {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  font-weight: 600;
  opacity: 0.75;
}

.tab-active .tab-day-no {
  color: var(--color-morandi-light);
}

.tab-date {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
}

.tab-theme {
  font-size: 0.76rem;
  letter-spacing: 0.02em;
  opacity: 0.85;
}

.day-content-wrapper {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-md);
  padding: 1.75rem 1.5rem;
  box-shadow: var(--shadow-paper);
}

@media (min-width: 768px) {
  .day-content-wrapper {
    padding: 2.75rem 2.5rem;
  }
}

.day-hero-banner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
  padding-bottom: 2.25rem;
  border-bottom: 1px solid var(--color-mist-light);
  margin-bottom: 2.25rem;
}

@media (min-width: 860px) {
  .day-hero-banner {
    grid-template-columns: 1.25fr 1fr;
    gap: 3rem;
  }
}

.day-badge-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.day-badge {
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  font-weight: 600;
  background-color: var(--color-morandi-light);
  color: var(--color-morandi-dark);
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-sm);
}

.stay-badge {
  font-size: 0.72rem;
  color: var(--color-mist-text);
}

.day-theme-zh {
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: var(--color-charcoal-main);
}

@media (min-width: 768px) {
  .day-theme-zh {
    font-size: 2.1rem;
  }
}

.day-theme-en {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-style: italic;
  color: var(--color-morandi-main);
  margin-bottom: 1rem;
  font-weight: 400;
}

.day-quote {
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-style: italic;
  line-height: 1.8;
  color: var(--color-charcoal-light);
}

.day-art-caption {
  margin-top: 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.art-tag {
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-morandi-main);
  font-weight: 600;
}

.art-title {
  font-family: var(--font-serif);
  font-size: 0.82rem;
  color: var(--color-charcoal-light);
}

.timeline-container {
  position: relative;
}

.timeline-track {
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 6px;
  width: 1px;
  background-color: var(--color-mist-border);
}

@media (min-width: 640px) {
  .timeline-track {
    left: 136px;
  }
}
</style>
