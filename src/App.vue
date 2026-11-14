<script setup lang="ts">
import NavbarHeader from '@/components/NavbarHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import FlightCardSection from '@/components/FlightCardSection.vue'
import DailyItinerarySection from '@/components/DailyItinerarySection.vue'
import AccommodationSection from '@/components/AccommodationSection.vue'
import ChecklistSection from '@/components/ChecklistSection.vue'
import GourmetDirectorySection from '@/components/GourmetDirectorySection.vue'
import MagazineFooter from '@/components/MagazineFooter.vue'
</script>

<template>
  <div class="magazine-app">
    <!-- Sticky Header -->
    <NavbarHeader />

    <!-- Main Content Stream -->
    <main>
      <HeroSection />
      <FlightCardSection />
      <DailyItinerarySection />
      <AccommodationSection />
      <ChecklistSection />
      <GourmetDirectorySection />
    </main>

    <!-- Magazine Colophon & Footer -->
    <MagazineFooter />
  </div>
</template>

<style scoped>
.magazine-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex-grow: 1;
}
</style>
