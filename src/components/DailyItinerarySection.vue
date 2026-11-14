<script setup lang="ts">
import { ref, computed } from 'vue'
import { daysData } from '@/data/daysData'
import type { DayPlan } from '@/types/itinerary'
import ItineraryMilestoneCard from '@/components/ItineraryMilestoneCard.vue'
import DailyItineraryBanner from '@/components/DailyItineraryBanner.vue'
import TransitStrategyBox from '@/components/TransitStrategyBox.vue'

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
        <!-- Day Banner Header Subcomponent -->
        <DailyItineraryBanner :day-plan="activeDay" />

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
  color: var(--color-charcoal-main);
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) and (pointer: fine) {
  .date-tab-btn:hover:not(.tab-active) {
    border-color: var(--color-morandi-main);
    background-color: var(--color-cream-warm);
  }
}

.date-tab-btn.tab-active,
.date-tab-btn.tab-active:hover,
.date-tab-btn.tab-active:focus,
.date-tab-btn.tab-active:active {
  border-color: var(--color-morandi-dark) !important;
  background-color: var(--color-morandi-dark) !important;
  color: var(--color-cream-pure) !important;
  box-shadow: 0 4px 14px rgba(62, 81, 94, 0.22);
}

.tab-day-no {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  font-weight: 600;
  color: var(--color-morandi-main);
}

.date-tab-btn.tab-active .tab-day-no {
  color: var(--color-morandi-light) !important;
}

.tab-date {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-charcoal-main);
}

.date-tab-btn.tab-active .tab-date {
  color: var(--color-cream-pure) !important;
}

.tab-theme {
  font-size: 0.76rem;
  letter-spacing: 0.02em;
  color: var(--color-charcoal-light);
}

.date-tab-btn.tab-active .tab-theme {
  color: rgba(255, 255, 255, 0.92) !important;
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
