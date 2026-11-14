<script setup lang="ts">
import type { ChecklistItem } from '@/types/itinerary'

defineProps<{
  items: ChecklistItem[]
}>()

const emit = defineEmits<{
  (e: 'toggle', id: string): void
}>()
</script>

<template>
  <div class="checklist-items">
    <div
      v-for="item in items"
      :key="item.id"
      class="check-row"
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
      <div class="check-text-group">
        <span class="check-text">{{ item.text }}</span>
        <span v-if="item.tip" class="check-tip">提示：{{ item.tip }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.checklist-items {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.check-row {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1rem;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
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

.check-text-group {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.check-text {
  font-size: 0.9rem;
  color: var(--color-charcoal-main);
  line-height: 1.5;
}

.check-tip {
  font-size: 0.78rem;
  color: var(--color-mist-text);
}
</style>
