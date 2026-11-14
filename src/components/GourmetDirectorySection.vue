<script setup lang="ts">
import { ref, computed } from 'vue'
import { gourmetList } from '@/data/gourmetData'

const activeRegion = ref<'ALL' | 'OTARU' | 'SAPPORO'>('ALL')

const filteredGourmet = computed(() => {
  if (activeRegion.value === 'OTARU') {
    return gourmetList.filter((item) => item.region.includes('小樽'))
  }
  if (activeRegion.value === 'SAPPORO') {
    return gourmetList.filter((item) => item.region.includes('札幌'))
  }
  return gourmetList
})
</script>

<template>
  <section id="gourmet" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">CULINARY & SOUVENIRS</span>
        <h2 class="section-title">美饌 ＆ 伴手禮指南</h2>
        <p class="section-subtitle">
          「在零下雪夜圍坐炭火烤肉，在石造倉庫品嚐雙層乳酪蛋糕。專為 6 人量身評選的在地名店。」
        </p>
      </div>

      <!-- Region Filter Tabs -->
      <div class="filter-tab-bar" role="tablist">
        <button
          type="button"
          class="filter-btn"
          :class="{ 'filter-active': activeRegion === 'ALL' }"
          @click="activeRegion = 'ALL'"
        >
          全區精選 ({{ gourmetList.length }})
        </button>
        <button
          type="button"
          class="filter-btn"
          :class="{ 'filter-active': activeRegion === 'OTARU' }"
          @click="activeRegion = 'OTARU'"
        >
          小樽港町 ({{ gourmetList.filter((i) => i.region.includes('小樽')).length }})
        </button>
        <button
          type="button"
          class="filter-btn"
          :class="{ 'filter-active': activeRegion === 'SAPPORO' }"
          @click="activeRegion = 'SAPPORO'"
        >
          札幌市區 ({{ gourmetList.filter((i) => i.region.includes('札幌')).length }})
        </button>
      </div>

      <!-- Cards Grid -->
      <div class="gourmet-grid">
        <div v-for="item in filteredGourmet" :key="item.id" class="gourmet-card">
          <div class="gourmet-top">
            <span class="gourmet-region-badge">{{ item.region }}</span>
            <span class="gourmet-cat-tag">{{ item.categoryLabel }} · {{ item.subCategory }}</span>
          </div>

          <h3 class="gourmet-name">{{ item.name }}</h3>
          <h4 class="gourmet-jp">{{ item.nameJp }}</h4>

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
          </div>

          <div class="group-tip-box">
            <span class="group-tip-label">6 人同行攻略</span>
            <p class="group-tip-text">{{ item.groupTipFor6 }}</p>
          </div>

          <div class="gourmet-link-row">
            <a
              :href="item.googleMapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="maps-link"
            >
              <span>查看 Google 地圖導航</span>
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
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-tab-bar {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: 9999px;
  padding: 0.4rem 1.1rem;
  font-size: 0.82rem;
  color: var(--color-charcoal-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: var(--color-morandi-main);
}

.filter-active {
  background-color: var(--color-morandi-dark);
  color: var(--color-cream-pure);
  border-color: var(--color-morandi-dark);
}

.gourmet-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .gourmet-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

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
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
  margin-bottom: 0.15rem;
}

.gourmet-jp {
  font-family: var(--font-serif);
  font-size: 0.82rem;
  font-style: italic;
  color: var(--color-mist-text);
  margin-bottom: 0.85rem;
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
}

.info-v {
  color: var(--color-charcoal-main);
  font-weight: 500;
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
