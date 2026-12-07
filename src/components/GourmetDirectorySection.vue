<script setup lang="ts">
import { useGourmetFilter, regionFilters, categoryFilters } from '@/composables/useGourmetFilter'
import GourmetCard from '@/components/GourmetCard.vue'

const { activeRegion, activeCategory, searchQuery, filteredGourmet, getRegionCount, resetFilters } =
  useGourmetFilter()
</script>

<template>
  <section id="gourmet" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">CULINARY & SOUVENIRS DIRECTORY</span>
        <h2 class="section-title">北海道美饌 ＆ 伴手禮評選</h2>
        <p class="section-subtitle">
          「在零下雪夜圍坐炭火烤肉，在百年石庫品嚐雙層乳酪蛋糕。專為 6 人量身評選的 22
          間在地代表性名店。」
        </p>
      </div>

      <!-- Control Bar: Region Tabs -->
      <div class="filter-tab-bar" role="tablist" aria-label="地區快速篩選">
        <button
          v-for="rf in regionFilters"
          :key="rf.key"
          type="button"
          class="filter-btn"
          :class="{ 'filter-active': activeRegion === rf.key }"
          @click="activeRegion = rf.key"
        >
          {{ rf.label }} ({{ getRegionCount(rf.key) }})
        </button>
      </div>

      <!-- Secondary Controls: Category & Search Input -->
      <div class="controls-row">
        <!-- Category Filter Pills -->
        <div class="category-pills">
          <button
            v-for="cf in categoryFilters"
            :key="cf.key"
            type="button"
            class="cat-pill"
            :class="{ 'cat-pill-active': activeCategory === cf.key }"
            @click="activeCategory = cf.key"
          >
            {{ cf.label }}
          </button>
        </div>

        <!-- Search Input -->
        <div class="search-input-box">
          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="搜尋餐廳、料理或關鍵字（如：湯咖哩、壽司）..."
            aria-label="搜尋餐廳名店"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="clear-btn"
            aria-label="清除搜尋"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>
      </div>

      <!-- Results Stats Header -->
      <div class="results-stats">
        <span class="stats-text">
          已為您呈現 <strong>{{ filteredGourmet.length }}</strong> 間嚴選名店
        </span>
        <button
          v-if="activeRegion !== 'ALL' || activeCategory !== 'ALL' || searchQuery"
          type="button"
          class="reset-link"
          @click="resetFilters"
        >
          重設所有篩選
        </button>
      </div>

      <!-- Cards Grid -->
      <div v-if="filteredGourmet.length > 0" class="gourmet-grid anim-bounce-in">
        <GourmetCard v-for="item in filteredGourmet" :key="item.id" :item="item" />
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-box">
          <span class="empty-title">查無符合條件的名店</span>
          <p class="empty-desc">
            找不到符合「{{ searchQuery }}」的餐廳。請嘗試清除關鍵字或切換地區篩選。
          </p>
          <button type="button" class="empty-btn" @click="resetFilters">重設篩選條件</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-tab-bar {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: 9999px;
  padding: 0.45rem 1.15rem;
  font-size: 0.82rem;
  color: var(--color-charcoal-light);
  cursor: pointer;
  transition: all 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) and (pointer: fine) {
  .filter-btn:hover:not(.filter-active) {
    border-color: var(--color-morandi-main);
    background-color: var(--color-cream-warm);
  }
}

.filter-active {
  background-color: var(--color-morandi-dark) !important;
  color: var(--color-cream-pure) !important;
  border-color: var(--color-morandi-dark) !important;
  box-shadow: 0 2px 8px rgba(62, 81, 94, 0.18);
}

.controls-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: stretch;
}

@media (min-width: 768px) {
  .controls-row {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.category-pills {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.cat-pill {
  background: transparent;
  border: 1px dashed var(--color-mist-border);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  color: var(--color-mist-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.cat-pill:hover {
  color: var(--color-charcoal-main);
  border-color: var(--color-morandi-main);
}

.cat-pill-active {
  background-color: var(--color-morandi-light);
  color: var(--color-morandi-dark);
  border-color: var(--color-morandi-main);
  font-weight: 600;
}

.search-input-box {
  position: relative;
  min-width: 260px;
}

.search-input {
  width: 100%;
  padding: 0.5rem 2rem 0.5rem 0.85rem;
  font-size: 0.82rem;
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-cream-pure);
  color: var(--color-charcoal-main);
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: var(--color-morandi-main);
}

.clear-btn {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--color-mist-text);
  font-size: 0.85rem;
  cursor: pointer;
  padding: 0.2rem;
}

.results-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-mist-light);
  font-size: 0.82rem;
  color: var(--color-charcoal-light);
}

.reset-link {
  background: transparent;
  border: none;
  color: var(--color-morandi-main);
  text-decoration: underline;
  cursor: pointer;
  font-size: 0.78rem;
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

.empty-state {
  padding: 3.5rem 1rem;
  text-align: center;
}

.empty-box {
  background-color: var(--color-cream-pure);
  border: 1px dashed var(--color-mist-border);
  border-radius: var(--radius-md);
  padding: 2.5rem 1.5rem;
  max-width: 480px;
  margin: 0 auto;
}

.empty-title {
  display: block;
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
  margin-bottom: 0.5rem;
}

.empty-desc {
  font-size: 0.88rem;
  color: var(--color-mist-text);
  margin-bottom: 1.25rem;
}

.empty-btn {
  background-color: var(--color-morandi-dark);
  color: var(--color-cream-pure);
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.empty-btn:hover {
  opacity: 0.9;
}
</style>
