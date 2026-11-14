<script setup lang="ts">
import { ref } from 'vue'
import { useChecklist } from '@/composables/useChecklist'
import ChecklistPreDeparture from '@/components/ChecklistPreDeparture.vue'
import ChecklistPackingCategories from '@/components/ChecklistPackingCategories.vue'

const {
  preChecklist,
  packingCategories,
  totalCount,
  completedCount,
  progressPercent,
  toggleItem,
  resetAll,
  checkAll,
} = useChecklist()

const activeTab = ref<'pre' | 'packing'>('pre')
</script>

<template>
  <section id="checklists" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">EDITORIAL CHECKLISTS</span>
        <h2 class="section-title">行前必備 ＆ 行李清單</h2>
        <p class="section-subtitle">
          「整理行李是旅行的開端。點選勾選項目，進度自動儲存於本機瀏覽器。」
        </p>
      </div>

      <!-- Progress Meter -->
      <div class="progress-box">
        <div class="progress-meta">
          <span class="progress-label">準備完成度</span>
          <span class="progress-stats">
            已完成 <strong>{{ completedCount }}</strong> / {{ totalCount }} 項 ({{
              progressPercent
            }}%)
          </span>
        </div>
        <div
          class="progress-bar-bg"
          role="progressbar"
          :aria-valuenow="progressPercent"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div class="progress-bar-fill" :style="{ width: `${progressPercent}%` }"></div>
        </div>
        <div class="progress-actions">
          <button type="button" class="action-btn" @click="checkAll">全選完成</button>
          <span class="action-sep">·</span>
          <button type="button" class="action-btn" @click="resetAll">清空重新勾選</button>
        </div>
      </div>

      <!-- Tab Switcher -->
      <div class="checklist-tab-nav" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'pre'"
          class="checklist-tab-btn"
          :class="{ 'tab-btn-active': activeTab === 'pre' }"
          @click="activeTab = 'pre'"
        >
          出發前必辦清單 ({{ preChecklist.filter((i) => i.checked).length }}/{{
            preChecklist.length
          }})
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'packing'"
          class="checklist-tab-btn"
          :class="{ 'tab-btn-active': activeTab === 'packing' }"
          @click="activeTab = 'packing'"
        >
          冬日行李打包清單 (4 大分類)
        </button>
      </div>

      <!-- Panel 1: Pre-departure Checklist -->
      <div v-if="activeTab === 'pre'" class="anim-bounce-in">
        <ChecklistPreDeparture :items="preChecklist" @toggle="toggleItem" />
      </div>

      <!-- Panel 2: Packing List Categories -->
      <div v-else class="anim-bounce-in">
        <ChecklistPackingCategories :categories="packingCategories" @toggle="toggleItem" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.progress-box {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 1px 4px rgba(36, 34, 32, 0.03);
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.65rem;
}

.progress-label {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-morandi-dark);
  font-weight: 600;
}

.progress-stats {
  font-size: 0.85rem;
  color: var(--color-charcoal-light);
}

.progress-bar-bg {
  width: 100%;
  height: 8px;
  background-color: var(--color-mist-light);
  border-radius: 9999px;
  overflow: hidden;
  margin-bottom: 0.65rem;
}

.progress-bar-fill {
  height: 100%;
  background-color: var(--color-morandi-main);
  border-radius: 9999px;
  transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.progress-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.action-btn {
  background: transparent;
  border: none;
  font-size: 0.78rem;
  color: var(--color-morandi-main);
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.action-btn:hover {
  color: var(--color-charcoal-main);
}

.action-sep {
  color: var(--color-mist-text);
}

.checklist-tab-nav {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
  border-bottom: 1px solid var(--color-mist-border);
  padding-bottom: 0.5rem;
}

.checklist-tab-btn {
  background: transparent;
  border: none;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--color-mist-text);
  padding: 0.5rem 0.85rem;
  cursor: pointer;
  position: relative;
  transition: color 0.2s ease;
}

.checklist-tab-btn:hover {
  color: var(--color-charcoal-main);
}

.tab-btn-active {
  color: var(--color-morandi-dark);
}

.tab-btn-active::after {
  content: '';
  position: absolute;
  bottom: -0.55rem;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-morandi-dark);
}
</style>
