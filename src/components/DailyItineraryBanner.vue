<script setup lang="ts">
import type { DayPlan } from '@/types/itinerary'
import SapporoTvTowerIllustration from '@/components/illustrations/SapporoTvTowerIllustration.vue'
import OtaruGasLampIllustration from '@/components/illustrations/OtaruGasLampIllustration.vue'
import TeineSkiIllustration from '@/components/illustrations/TeineSkiIllustration.vue'
import RapidAirportTrainIllustration from '@/components/illustrations/RapidAirportTrainIllustration.vue'

defineProps<{
  dayPlan: DayPlan
}>()

const getStayShort = (name: string): string => {
  const parts = name.split('(')
  return (parts[0] || name).trim()
}
</script>

<template>
  <div class="day-hero-banner">
    <div class="day-title-block">
      <div class="day-badge-row">
        <span class="day-badge">DAY 0{{ dayPlan.day }} · {{ dayPlan.weekday }}</span>
        <span class="stay-badge">旅宿：{{ getStayShort(dayPlan.accommodationName) }}</span>
      </div>
      <h3 class="day-theme-zh">{{ dayPlan.themeZh }}</h3>
      <h4 class="day-theme-en">{{ dayPlan.themeEn }}</h4>
      <p class="day-quote">「{{ dayPlan.quote }}」</p>
    </div>

    <!-- Day Featured Illustration in Polaroid Frame -->
    <div class="day-art-polaroid polaroid-card">
      <SapporoTvTowerIllustration v-if="dayPlan.day === 1" />
      <OtaruGasLampIllustration v-else-if="dayPlan.day === 2" />
      <TeineSkiIllustration v-else-if="dayPlan.day >= 3 && dayPlan.day <= 5" />
      <RapidAirportTrainIllustration v-else />

      <div class="day-art-caption">
        <span class="art-tag">Editorial Feature</span>
        <span v-if="dayPlan.day === 1" class="art-title">大通公園白色燈樹節與電視塔</span>
        <span v-else-if="dayPlan.day === 2" class="art-title">小樽百年運河與 63 盞煤氣燈</span>
        <span v-else-if="dayPlan.day >= 3 && dayPlan.day <= 5" class="art-title"
          >手稻山奧林匹亞粉雪與夜間雪道</span
        >
        <span v-else class="art-title">琴似直通新千歲機場神級直達車</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
</style>
