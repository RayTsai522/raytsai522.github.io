<script setup lang="ts">
import type { TransitNote } from '@/types/itinerary'

defineProps<{
  transitNotes: TransitNote[]
}>()
</script>

<template>
  <div class="transit-strategy-box">
    <div class="strategy-header">
      <span class="strategy-icon">✦</span>
      <span class="strategy-title">本日關鍵交通方案 (6人最佳化)</span>
    </div>
    <div class="strategy-cards">
      <div v-for="(tNote, tIdx) in transitNotes" :key="tIdx" class="strategy-card">
        <div class="strategy-top">
          <span class="strategy-route">{{ tNote.title }}</span>
          <span class="strategy-badge">{{ tNote.badge }}</span>
        </div>
        <p class="strategy-desc">{{ tNote.desc }}</p>
        <span v-if="tNote.cost" class="strategy-cost">車資估算：{{ tNote.cost }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.transit-strategy-box {
  background-color: var(--color-cream-warm);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem;
  margin-bottom: 2.5rem;
}

.strategy-header {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.85rem;
}

.strategy-icon {
  color: var(--color-amber-gold);
  font-size: 0.85rem;
}

.strategy-title {
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-charcoal-main);
}

.strategy-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

@media (min-width: 680px) {
  .strategy-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

.strategy-card {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.strategy-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.strategy-route {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
}

.strategy-badge {
  font-size: 0.7rem;
  background-color: var(--color-morandi-light);
  color: var(--color-morandi-dark);
  padding: 0.1rem 0.45rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.strategy-desc {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--color-charcoal-light);
}

.strategy-cost {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-amber-gold);
}
</style>
