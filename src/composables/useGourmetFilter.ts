import { ref, computed } from 'vue'
import { gourmetList } from '@/data/gourmetData'

export const regionFilters = [
  { key: 'ALL', label: '全區精選' },
  { key: 'KOTONI', label: '琴似民宿圈' },
  { key: 'OTARU', label: '小樽港町' },
  { key: 'ODORI', label: '大通 ＆ 狸小路' },
  { key: 'SUSUKINO', label: '薄野夜間圈' },
  { key: 'STATION', label: '札幌車站商圈' },
] as const

export const categoryFilters = [
  { key: 'ALL', label: '全部類型' },
  { key: 'MEAL', label: '正餐盛宴' },
  { key: 'SWEET', label: '甜品・咖啡・伴手禮' },
  { key: 'NIGHT', label: '居酒屋・微醺宵夜' },
] as const

export type RegionKey = (typeof regionFilters)[number]['key']
export type CategoryKey = (typeof categoryFilters)[number]['key']

export function useGourmetFilter() {
  const activeRegion = ref<RegionKey>('ALL')
  const activeCategory = ref<CategoryKey>('ALL')
  const searchQuery = ref('')

  const normalizeText = (str: string) =>
    str.toLowerCase().replace(/壽/g, '寿').replace(/雞/g, '鶏').replace(/麵/g, '麺')

  const filteredGourmet = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const normQ = normalizeText(query)

    return gourmetList.filter((item) => {
      // 1. Region filter
      if (activeRegion.value === 'KOTONI' && !item.region.includes('琴似')) return false
      if (activeRegion.value === 'OTARU' && !item.region.includes('小樽')) return false
      if (activeRegion.value === 'ODORI' && !item.region.includes('大通')) return false
      if (activeRegion.value === 'SUSUKINO' && !item.region.includes('薄野')) return false
      if (activeRegion.value === 'STATION' && !item.region.includes('車站')) return false

      // 2. Category filter
      if (activeCategory.value === 'MEAL') {
        const isMeal =
          item.categoryLabel.includes('餐廳') &&
          !item.subCategory.includes('居酒屋') &&
          !item.subCategory.includes('啤酒')
        if (!isMeal) return false
      } else if (activeCategory.value === 'SWEET') {
        const isSweet =
          item.categoryLabel.includes('點心') ||
          item.categoryLabel.includes('伴手禮') ||
          item.subCategory.includes('咖啡')
        if (!isSweet) return false
      } else if (activeCategory.value === 'NIGHT') {
        const isNight =
          item.subCategory.includes('居酒屋') ||
          item.subCategory.includes('啤酒') ||
          item.subCategory.includes('調酒') ||
          item.subCategory.includes('宵夜') ||
          item.hours.includes('03:00') ||
          item.hours.includes('02:00')
        if (!isNight) return false
      }

      // 3. Search query filter
      if (normQ) {
        const corpus = normalizeText(
          `${item.name} ${item.nameJp} ${item.categoryLabel} ${item.subCategory} ${item.highlight} ${item.groupTipFor6} ${item.address}`,
        )
        if (!corpus.includes(normQ)) {
          return false
        }
      }

      return true
    })
  })

  const getRegionCount = (key: RegionKey) => {
    if (key === 'ALL') return gourmetList.length
    if (key === 'KOTONI') return gourmetList.filter((i) => i.region.includes('琴似')).length
    if (key === 'OTARU') return gourmetList.filter((i) => i.region.includes('小樽')).length
    if (key === 'ODORI') return gourmetList.filter((i) => i.region.includes('大通')).length
    if (key === 'SUSUKINO') return gourmetList.filter((i) => i.region.includes('薄野')).length
    if (key === 'STATION') return gourmetList.filter((i) => i.region.includes('車站')).length
    return 0
  }

  const resetFilters = () => {
    activeRegion.value = 'ALL'
    activeCategory.value = 'ALL'
    searchQuery.value = ''
  }

  return {
    activeRegion,
    activeCategory,
    searchQuery,
    filteredGourmet,
    getRegionCount,
    resetFilters,
  }
}
