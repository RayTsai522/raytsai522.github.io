import type { GourmetItem } from '@/types/itinerary'
import { otaruGourmetList } from './gourmet/otaru'
import { sapporoOdoriGourmetList } from './gourmet/sapporoOdori'
import { sapporoSusukinoGourmetList } from './gourmet/sapporoSusukino'
import { sapporoStationGourmetList } from './gourmet/sapporoStation'
import { kotoniGourmetList } from './gourmet/kotoni'

export const gourmetList: GourmetItem[] = [
  ...otaruGourmetList,
  ...sapporoOdoriGourmetList,
  ...sapporoSusukinoGourmetList,
  ...sapporoStationGourmetList,
  ...kotoniGourmetList,
]

export {
  otaruGourmetList,
  sapporoOdoriGourmetList,
  sapporoSusukinoGourmetList,
  sapporoStationGourmetList,
  kotoniGourmetList,
}
