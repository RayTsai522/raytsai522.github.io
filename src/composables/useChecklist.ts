import { ref, computed, watch, onMounted } from 'vue'
import type { ChecklistItem, PackingCategory } from '@/types/itinerary'
import { preDepartureChecklist, packingListCategories } from '@/data/tripOverview'

const STORAGE_KEY = 'snb_sapporo_checklist_state_v1'

export function useChecklist() {
  const preChecklist = ref<ChecklistItem[]>(JSON.parse(JSON.stringify(preDepartureChecklist)))
  const packingCategories = ref<PackingCategory[]>(
    JSON.parse(JSON.stringify(packingListCategories)),
  )

  const loadSavedState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const savedMap: Record<string, boolean> = JSON.parse(raw)

      preChecklist.value.forEach((item) => {
        const val = savedMap[item.id]
        if (typeof val === 'boolean') {
          item.checked = val
        }
      })

      packingCategories.value.forEach((cat) => {
        cat.items.forEach((item) => {
          const val = savedMap[item.id]
          if (typeof val === 'boolean') {
            item.checked = val
          }
        })
      })
    } catch {
      // Graceful fallback if storage fails
    }
  }

  const persistState = () => {
    try {
      const stateMap: Record<string, boolean> = {}
      preChecklist.value.forEach((item) => {
        stateMap[item.id] = item.checked
      })
      packingCategories.value.forEach((cat) => {
        cat.items.forEach((item) => {
          stateMap[item.id] = item.checked
        })
      })
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateMap))
    } catch {
      // Storage unavailable
    }
  }

  const toggleItem = (itemId: string) => {
    const preItem = preChecklist.value.find((i) => i.id === itemId)
    if (preItem) {
      preItem.checked = !preItem.checked
      persistState()
      return
    }

    for (const cat of packingCategories.value) {
      const packItem = cat.items.find((i) => i.id === itemId)
      if (packItem) {
        packItem.checked = !packItem.checked
        persistState()
        return
      }
    }
  }

  const totalCount = computed(() => {
    const preCount = preChecklist.value.length
    const packCount = packingCategories.value.reduce((acc, cat) => acc + cat.items.length, 0)
    return preCount + packCount
  })

  const completedCount = computed(() => {
    const preDone = preChecklist.value.filter((i) => i.checked).length
    const packDone = packingCategories.value.reduce(
      (acc, cat) => acc + cat.items.filter((i) => i.checked).length,
      0,
    )
    return preDone + packDone
  })

  const progressPercent = computed(() => {
    if (totalCount.value === 0) return 0
    return Math.round((completedCount.value / totalCount.value) * 100)
  })

  const resetAll = () => {
    preChecklist.value.forEach((i) => (i.checked = false))
    packingCategories.value.forEach((cat) => cat.items.forEach((i) => (i.checked = false)))
    persistState()
  }

  const checkAll = () => {
    preChecklist.value.forEach((i) => (i.checked = true))
    packingCategories.value.forEach((cat) => cat.items.forEach((i) => (i.checked = true)))
    persistState()
  }

  onMounted(() => {
    loadSavedState()
  })

  watch([preChecklist, packingCategories], persistState, { deep: true })

  return {
    preChecklist,
    packingCategories,
    totalCount,
    completedCount,
    progressPercent,
    toggleItem,
    resetAll,
    checkAll,
  }
}
