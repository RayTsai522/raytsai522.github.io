<script setup lang="ts">
import type { PackingCategory } from '@/types/itinerary'

defineProps<{
  categories: PackingCategory[]
}>()

const emit = defineEmits<{
  (e: 'toggle', id: string): void
}>()
</script>

<template>
  <div class="packing-grid">
    <div v-for="category in categories" :key="category.id" class="packing-category-card">
      <div class="cat-header">
        <span class="cat-title">{{ category.categoryName }}</span>
        <span class="cat-count">
          {{ category.items.filter((i) => i.checked).length }}/{{ category.items.length }}
        </span>
      </div>

      <div class="cat-items">
        <div
          v-for="item in category.items"
          :key="item.id"
          class="check-row small-row"
          :class="{ 'row-checked': item.checked }"
          @click="emit('toggle', item.id)"
        >
          <div class="check-box" :class="{ 'box-checked': item.checked }">
            <svg
              v-if="item.checked"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <span class="check-text">{{ item.text }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.packing-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .packing-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.packing-category-card {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(36, 34, 32, 0.03);
}

.cat-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 1px solid var(--color-mist-light);
  padding-bottom: 0.5rem;
  margin-bottom: 0.85rem;
}

.cat-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-morandi-dark);
  letter-spacing: 0.05em;
}

.cat-count {
  font-size: 0.75rem;
  color: var(--color-mist-text);
}

.cat-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.check-row {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}

.small-row {
  padding: 0.6rem 0.75rem;
}

.check-row:hover {
  border-color: var(--color-morandi-main);
}

.row-checked {
  background-color: var(--color-cream-warm);
  opacity: 0.75;
}

.row-checked .check-text {
  text-decoration: line-through;
  color: var(--color-mist-text);
}

.check-box {
  width: 18px;
  height: 18px;
  border: 1.5px solid var(--color-mist-text);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.15rem;
  flex-shrink: 0;
  transition: all 0.2s ease;
  color: var(--color-cream-pure);
}

.box-checked {
  background-color: var(--color-morandi-dark);
  border-color: var(--color-morandi-dark);
}

.check-text {
  font-size: 0.88rem;
  color: var(--color-charcoal-main);
  line-height: 1.5;
}
</style>
