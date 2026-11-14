<script setup lang="ts">
import { flightInbound, flightOutbound } from '@/data/tripOverview'
import FlightTicketCard from '@/components/FlightTicketCard.vue'
</script>

<template>
  <section id="flights" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">FLIGHT SCHEDULE</span>
        <h2 class="section-title">往返北國航班</h2>
        <p class="section-subtitle">「在破曉前的微光中登機，在初落銀雪的千歲機場降落。」</p>
      </div>

      <div class="flights-grid">
        <FlightTicketCard
          :flight="flightInbound"
          direction-label="去程航班 ｜ INBOUND"
          flight-date="2026.12.11 (週五)"
          duration-text="約 3 小時 35 分"
        />

        <FlightTicketCard
          :flight="flightOutbound"
          direction-label="回程航班 ｜ OUTBOUND"
          flight-date="2026.12.16 (週三)"
          duration-text="約 4 小時 40 分"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.flights-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 860px) {
  .flights-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
