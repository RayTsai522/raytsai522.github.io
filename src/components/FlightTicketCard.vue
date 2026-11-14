<script setup lang="ts">
import type { FlightInfo } from '@/types/itinerary'

defineProps<{
  flight: FlightInfo
  directionLabel: string
  flightDate: string
  durationText: string
}>()
</script>

<template>
  <div class="flight-ticket">
    <div class="ticket-header">
      <div class="airline-brand">
        <span class="airline-tag">{{ directionLabel }}</span>
        <span class="airline-name">{{ flight.airline }}</span>
      </div>
      <span class="flight-no">{{ flight.flightNumber }}</span>
    </div>

    <div class="ticket-route">
      <div class="route-point">
        <span class="route-city">{{ flight.departure.airport.split('(')[0]?.trim() }}</span>
        <span class="route-code">{{
          flight.departure.airport.match(/\(([^)]+)\)/)?.[1] || 'TPE'
        }}</span>
        <span class="route-time">{{ flight.departure.time }}</span>
      </div>

      <div class="route-arrow-col">
        <span class="flight-duration">{{ durationText }}</span>
        <div class="flight-line">
          <span class="plane-icon">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M12 2L15 8L21 9L16 14L17 21L12 18L7 21L8 14L3 9L9 8L12 2Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </div>
        <span class="flight-date">{{ flightDate }}</span>
      </div>

      <div class="route-point text-right">
        <span class="route-city">{{ flight.arrival.airport.split('(')[0]?.trim() }}</span>
        <span class="route-code">{{
          flight.arrival.airport.match(/\(([^)]+)\)/)?.[1] || 'CTS'
        }}</span>
        <span class="route-time">{{ flight.arrival.time }}</span>
      </div>
    </div>

    <div class="ticket-perforation"></div>

    <div class="ticket-footer">
      <div v-if="flight.checkInCounter" class="info-row">
        <span class="info-label">報到櫃台</span>
        <span class="info-val">{{ flight.checkInCounter }}</span>
      </div>
      <div v-if="flight.notes" class="info-row">
        <span class="info-label">搭乘建議</span>
        <span class="info-val">{{ flight.notes }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.flight-ticket {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-paper);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.ticket-header {
  padding: 1.25rem 1.5rem;
  background-color: var(--color-cream-warm);
  border-bottom: 1px solid var(--color-mist-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.airline-brand {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.airline-tag {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: var(--color-morandi-main);
  font-weight: 600;
}

.airline-name {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
}

.flight-no {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--color-morandi-dark);
}

.ticket-route {
  padding: 2rem 1.5rem;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
}

.route-point {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.text-right {
  text-align: right;
}

.route-city {
  font-size: 0.8rem;
  color: var(--color-mist-text);
  letter-spacing: 0.05em;
}

.route-code {
  font-family: var(--font-serif);
  font-size: 1.85rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-charcoal-main);
}

.route-time {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-morandi-dark);
}

.route-arrow-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  min-width: 110px;
}

.flight-duration {
  font-size: 0.72rem;
  color: var(--color-mist-text);
}

.flight-line {
  position: relative;
  width: 100%;
  height: 1px;
  background-color: var(--color-mist-border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.plane-icon {
  background-color: var(--color-cream-pure);
  padding: 0 0.35rem;
  color: var(--color-morandi-main);
}

.flight-date {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-charcoal-light);
}

.ticket-perforation {
  position: relative;
  height: 1px;
  border-top: 2px dashed var(--color-mist-border);
  margin: 0 1rem;
}

.ticket-perforation::before,
.ticket-perforation::after {
  content: '';
  position: absolute;
  top: -10px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: var(--color-cream-base);
  border: 1px solid var(--color-mist-border);
}

.ticket-perforation::before {
  left: -20px;
}

.ticket-perforation::after {
  right: -20px;
}

.ticket-footer {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background-color: var(--color-cream-pure);
}

.info-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

@media (min-width: 480px) {
  .info-row {
    flex-direction: row;
    gap: 0.85rem;
  }
}

.info-label {
  font-size: 0.75rem;
  color: var(--color-mist-text);
  min-width: 70px;
}

.info-val {
  font-size: 0.84rem;
  color: var(--color-charcoal-main);
  line-height: 1.5;
}
</style>
