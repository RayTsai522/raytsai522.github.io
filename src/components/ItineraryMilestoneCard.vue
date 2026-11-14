<script setup lang="ts">
import type { Milestone } from '@/types/itinerary'

defineProps<{
  milestone: Milestone
  index: number
}>()

const getTransitBadgeClass = (type?: string) => {
  switch (type) {
    case 'jr':
      return 'badge-jr'
    case 'taxi':
      return 'badge-taxi'
    case 'subway':
      return 'badge-subway'
    case 'bus':
      return 'badge-bus'
    case 'walk':
      return 'badge-walk'
    case 'flight':
      return 'badge-flight'
    default:
      return 'badge-default'
  }
}

const getTransitLabel = (type?: string) => {
  switch (type) {
    case 'jr':
      return 'JR 鐵道'
    case 'taxi':
      return '計程車'
    case 'subway':
      return '地下鐵'
    case 'bus':
      return '滑雪專車'
    case 'walk':
      return '徒步散策'
    case 'flight':
      return '航空班機'
    default:
      return '交通移動'
  }
}
</script>

<template>
  <div class="timeline-node">
    <!-- Time Column -->
    <div class="node-time-col">
      <div class="node-bullet">
        <span class="bullet-inner"></span>
      </div>
      <span class="node-time">{{ milestone.time }}</span>
    </div>

    <!-- Content Card -->
    <div class="node-card" :class="{ 'card-must-visit': milestone.mustVisit }">
      <div class="node-card-header">
        <div class="node-badges">
          <span class="node-category-tag">{{ milestone.tag }}</span>
          <span
            v-if="milestone.transitType"
            class="transit-badge"
            :class="getTransitBadgeClass(milestone.transitType)"
          >
            {{ getTransitLabel(milestone.transitType) }}
          </span>
          <span v-if="milestone.mustVisit" class="stamp-badge">
            <span class="stamp-star">✦</span> 必去推薦
          </span>
        </div>
        <span class="node-index">FIG. {{ index + 1 }}</span>
      </div>

      <h3 class="node-title">{{ milestone.titleZh }}</h3>
      <h4 v-if="milestone.titleEn" class="node-title-en">{{ milestone.titleEn }}</h4>

      <p class="node-desc">{{ milestone.desc }}</p>

      <div v-if="milestone.editorialNote" class="editorial-box">
        <span class="editorial-label">攝影 ＆ 漫步筆記</span>
        <p class="editorial-content">{{ milestone.editorialNote }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-node {
  display: grid;
  grid-template-columns: 1fr;
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 2.25rem;
}

@media (min-width: 640px) {
  .timeline-node {
    grid-template-columns: 130px 1fr;
    padding-left: 0;
    gap: 1.5rem;
  }
}

.node-time-col {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  margin-bottom: 0.5rem;
  position: relative;
}

.node-bullet {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1.5px solid var(--color-morandi-main);
  background-color: var(--color-cream-pure);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.25rem;
  flex-shrink: 0;
}

.bullet-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-morandi-main);
}

.node-time {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-morandi-dark);
  letter-spacing: 0.02em;
}

.node-card {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem 1.4rem;
  box-shadow: 0 2px 10px rgba(36, 34, 32, 0.03);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.node-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-paper);
}

.card-must-visit {
  border-left: 3px solid var(--color-stamp-red);
}

.node-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.node-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.node-category-tag {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: var(--color-mist-text);
  font-weight: 600;
  text-transform: uppercase;
}

.transit-badge {
  font-size: 0.7rem;
  padding: 0.12rem 0.45rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  letter-spacing: 0.03em;
}

.badge-jr {
  background-color: #edf2f5;
  color: var(--color-tag-jr);
  border: 1px solid #d2dfe8;
}

.badge-taxi {
  background-color: #faf4ed;
  color: var(--color-tag-taxi);
  border: 1px solid #ebd9c5;
}

.badge-subway {
  background-color: #eef4f1;
  color: var(--color-tag-subway);
  border: 1px solid #d4e4db;
}

.badge-bus {
  background-color: #f1f3f5;
  color: var(--color-tag-bus);
  border: 1px solid #dcdfe3;
}

.badge-walk {
  background-color: #f5f2ee;
  color: var(--color-tag-walk);
  border: 1px solid #e3ddd5;
}

.badge-flight {
  background-color: #f2eef6;
  color: #5e4770;
  border: 1px solid #dfd4e6;
}

.badge-default {
  background-color: var(--color-mist-light);
  color: var(--color-charcoal-light);
}

.stamp-star {
  font-size: 0.75rem;
}

.node-index {
  font-family: var(--font-serif);
  font-size: 0.75rem;
  font-style: italic;
  color: var(--color-mist-text);
}

.node-title {
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.2rem;
  color: var(--color-charcoal-main);
  line-height: 1.4;
}

.node-title-en {
  font-family: var(--font-serif);
  font-size: 0.85rem;
  font-style: italic;
  color: var(--color-mist-text);
  margin-bottom: 0.75rem;
  font-weight: 400;
}

.node-desc {
  font-size: 0.9rem;
  line-height: 1.75;
  color: var(--color-charcoal-light);
  margin-bottom: 0.75rem;
}

.editorial-box {
  background-color: var(--color-cream-warm);
  border-left: 2px solid var(--color-amber-gold);
  padding: 0.6rem 0.85rem;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  margin-top: 0.5rem;
}

.editorial-label {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: var(--color-amber-gold);
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 0.2rem;
}

.editorial-content {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--color-charcoal-main);
}
</style>
