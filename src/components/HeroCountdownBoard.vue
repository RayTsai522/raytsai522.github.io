<script setup lang="ts">
import { useCountdown } from '@/composables/useCountdown'

const { days, hours, minutes, seconds, isDeparted } = useCountdown()
</script>

<template>
  <div class="countdown-board">
    <div class="countdown-header">
      <span class="countdown-tag">COUNTDOWN TO SAPPORO</span>
      <span class="countdown-target">2026.12.11 · TPE 06:20</span>
    </div>

    <div v-if="!isDeparted" class="countdown-timer">
      <div class="time-box">
        <span class="time-digit">{{ days }}</span>
        <span class="time-unit">DAYS</span>
      </div>
      <span class="time-colon">:</span>
      <div class="time-box">
        <span class="time-digit">{{ String(hours).padStart(2, '0') }}</span>
        <span class="time-unit">HOURS</span>
      </div>
      <span class="time-colon">:</span>
      <div class="time-box">
        <span class="time-digit">{{ String(minutes).padStart(2, '0') }}</span>
        <span class="time-unit">MINS</span>
      </div>
      <span class="time-colon">:</span>
      <div class="time-box">
        <span class="time-digit">{{ String(seconds).padStart(2, '0') }}</span>
        <span class="time-unit">SECS</span>
      </div>
    </div>
    <div v-else class="countdown-departed">旅程已啟航 ｜ 願每一步皆滿載北國美好回憶</div>
  </div>
</template>

<style scoped>
.countdown-board {
  background-color: var(--color-cream-warm);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
}

.countdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.85rem;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  color: var(--color-mist-text);
}

.countdown-tag {
  color: var(--color-morandi-dark);
  font-weight: 600;
}

.countdown-timer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.time-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 3.2rem;
}

.time-digit {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-charcoal-main);
}

.time-unit {
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--color-mist-text);
  margin-top: 0.25rem;
}

.time-colon {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-mist-text);
  margin-bottom: 0.8rem;
}

.countdown-departed {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-style: italic;
  color: var(--color-pine-green);
  text-align: center;
  padding: 0.5rem 0;
}
</style>
