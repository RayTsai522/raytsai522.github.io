<script setup lang="ts">
import type { GourmetItem } from '@/types/itinerary'

defineProps<{
  item: GourmetItem
}>()
</script>

<template>
  <div class="gourmet-card">
    <div class="gourmet-top">
      <span class="gourmet-region-badge">{{ item.region }}</span>
      <span class="gourmet-cat-tag">{{ item.categoryLabel }} · {{ item.subCategory }}</span>
    </div>

    <h3 class="gourmet-name">{{ item.name }}</h3>
    <h4 class="gourmet-jp">{{ item.nameJp }}</h4>

    <div v-if="item.distance" class="gourmet-distance">
      <span class="loc-pin">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </span>
      <span>{{ item.distance }}</span>
    </div>

    <p class="gourmet-highlight">{{ item.highlight }}</p>

    <div class="gourmet-info-block">
      <div class="info-line">
        <span class="info-k">營業時段</span>
        <span class="info-v">{{ item.hours }}</span>
      </div>
      <div class="info-line">
        <span class="info-k">訂位政策</span>
        <span class="info-v">{{ item.bookingPolicy }}</span>
      </div>
      <div v-if="item.address" class="info-line">
        <span class="info-k">店舖地址</span>
        <span class="info-v">{{ item.address }}</span>
      </div>
    </div>

    <div class="group-tip-box">
      <span class="group-tip-label">6 人同行攻略</span>
      <p class="group-tip-text">{{ item.groupTipFor6 }}</p>
    </div>

    <div class="gourmet-link-row">
      <a :href="item.googleMapsUrl" target="_blank" rel="noopener noreferrer" class="maps-link">
        <span>在 Google 地圖中查看導航</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
.gourmet-card {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 4px rgba(36, 34, 32, 0.03);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.gourmet-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-paper);
}

.gourmet-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.65rem;
}

.gourmet-region-badge {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--color-morandi-dark);
  background-color: var(--color-morandi-light);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.gourmet-cat-tag {
  font-size: 0.72rem;
  color: var(--color-mist-text);
}

.gourmet-name {
  font-size: 1.22rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
  margin-bottom: 0.15rem;
  line-height: 1.35;
}

.gourmet-jp {
  font-family: var(--font-serif);
  font-size: 0.82rem;
  font-style: italic;
  color: var(--color-mist-text);
  margin-bottom: 0.65rem;
}

.gourmet-distance {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: var(--color-morandi-dark);
  margin-bottom: 0.85rem;
}

.loc-pin {
  color: var(--color-morandi-main);
  display: inline-flex;
}

.gourmet-highlight {
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--color-charcoal-light);
  margin-bottom: 1rem;
}

.gourmet-info-block {
  background-color: var(--color-cream-warm);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 0.65rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.info-line {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  font-size: 0.78rem;
}

@media (min-width: 480px) {
  .info-line {
    flex-direction: row;
    gap: 0.75rem;
  }
}

.info-k {
  color: var(--color-mist-text);
  min-width: 60px;
  flex-shrink: 0;
}

.info-v {
  color: var(--color-charcoal-main);
  font-weight: 500;
  line-height: 1.5;
}

.group-tip-box {
  background-color: #faf5ee;
  border-left: 2px solid var(--color-amber-gold);
  padding: 0.65rem 0.85rem;
  margin-bottom: 1.25rem;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  flex-grow: 1;
}

.group-tip-label {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: var(--color-amber-gold);
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 0.2rem;
}

.group-tip-text {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--color-charcoal-main);
}

.gourmet-link-row {
  margin-top: auto;
}

.maps-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.82rem;
  color: var(--color-morandi-main);
  font-weight: 600;
}

.maps-link:hover {
  color: var(--color-charcoal-main);
  text-decoration: underline;
}
</style>
