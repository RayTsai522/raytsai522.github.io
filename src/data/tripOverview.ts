import type {
  TripOverview,
  FlightInfo,
  Accommodation,
  ChecklistItem,
  PackingCategory,
} from '@/types/itinerary'

export const tripOverview: TripOverview = {
  title: 'SAPPORO ｜ 札幌冬日散策特刊',
  edition: 'Volume 01 · Special Winter Edition',
  dateRange: '2026-12-11 至 2026-12-16',
  totalDuration: '6 天 5 夜',
  destination: '日本北海道（札幌、小樽、手稻及周邊）',
  travelersCount: 6,
  travelersNotes:
    '全員 6 人成人同行。所有交通安排（計程車拆搭 2 台車）與餐廳挑選（排煙佳、可訂位、包廂或獨立大桌）均專為 6 人量身設計。',
  season: '初冬銀白雪季',
  temperature: '-1°C ～ 3°C',
  specialEvents: [
    '札幌白色燈樹節 (Sapporo White Illumination) ｜ 大通公園 3～5 丁目幾何水晶光雕',
    '慕尼黑聖誕市集 (German Christmas Market) ｜ 大通公園 2 丁目歐風木造小屋',
    '小樽運河煤氣燈散策 (Otaru Canal Gas Lamps) ｜ 63 盞瓦斯燈藍調雪景與百年石庫',
    '手稻山冬奧粉雪滑雪體驗 ｜ 奧林匹亞區粉雪與璀璨夜滑',
  ],
}

export const flightInbound: FlightInfo = {
  airline: '台灣虎航 (Tigerair Taiwan)',
  flightNumber: 'IT 234',
  departure: { airport: '台北桃園 (TPE)', time: '06:20' },
  arrival: { airport: '札幌新千歲 (CTS)', time: '10:55' },
  notes: '廉航無免費餐點，可自備輕食。預計出關約 45～60 分鐘，直奔國內線 B1F 搭乘 JR 快速機場號。',
  checkInCounter: '桃園機場第一航廈 虎航櫃台（03:50 開櫃，05:35 關櫃）',
}

export const flightOutbound: FlightInfo = {
  airline: '台灣虎航 (Tigerair Taiwan)',
  flightNumber: 'IT 235',
  departure: { airport: '札幌新千歲 (CTS)', time: '11:55' },
  arrival: { airport: '台北桃園 (TPE)', time: '15:35' },
  notes:
    '琴似站搭 08:22 直達電車 51 分鐘直達機場 B1F。託運後至國內線',
  checkInCounter: '新千歲國際線航廈 3F 虎航櫃台（09:25 開櫃，11:10 嚴格關櫃）',
}

export const accommodations: Accommodation[] = [
  {
    id: 'acc-01',
    nameZh: '札幌大通溫德姆花園酒店',
    nameEn: 'Wyndham Garden Sapporo Odori',
    address: '北海道札幌市中央区南2条西7丁目',
    stayDates: '12/11 (週五) 1 晚',
    checkInTime: '15:00（13:30 可先行寄存行李）',
    checkOutTime: '12/12 10:30',
    highlights:
      '坐落於狸小路 7 丁目旁，出門即是復古拱廊商店街，避風遮雪。步行 5 分鐘抵達大通公園燈樹節與聖誕市集。',
    googleMapQuery: 'Wyndham Garden Sapporo Odori 札幌大通溫德姆花園酒店',
  },
  {
    id: 'acc-02',
    nameZh: '札幌琴似包棟民宿',
    nameEn: 'Kotoni Homestay Sapporo',
    address: '北海道札幌市西区琴似1条1丁目7',
    stayDates: '12/12 ～ 12/16 (連續 4 晚)',
    checkInTime: '12/12 15:00 後（早晨 10:30 可先寄放大行李）',
    checkOutTime: '12/16 08:15',
    highlights:
      '距離 JR 琴似站東口僅步行 2 分鐘！往返小樽快速列車 28 分鐘直達；往返手稻滑雪場電車僅 10 分鐘；到札幌站僅 1 站 5 分鐘。',
    googleMapQuery: '北海道札幌市西区琴似1条1丁目7',
  },
]

export const preDepartureChecklist: ChecklistItem[] = [
  {
    id: 'pre-01',
    text: '護照並確認效期',
    tip: '記得帶',
    checked: false,
  },
  {
    id: 'pre-02',
    text: '填妥 Visit Japan Web（VJW）入境與海關申報',
    tip: '產生 QR Code 並截圖備用',
    checked: false,
  },
  {
    id: 'pre-03',
    text: 'iPhone 綁定數位西瓜卡 (Suica / PASMO / ICOCA)',
    tip: '確認 Apple Pay 交通卡感應順暢並預先加值',
    checked: false,
  },
  {
    id: 'pre-04',
    text: '換妥日幣現金（每人約 3～5 萬日圓現鈔）',
    tip: '部分居酒屋、古蹟食堂與拉麵機僅收現金',
    checked: false,
  },
  {
    id: 'pre-05',
    text: '開通國際網路（日本 eSIM / 實體漫遊卡）',
    tip: '確認手機支援頻段並記下 APN 設定',
    checked: false,
  },
  {
    id: 'pre-06',
    text: '投保海外突發疾病與旅遊平安不便險',
    tip: '涵蓋滑雪運動醫療險與班機延誤理賠條款',
    checked: false,
  },
  {
    id: 'pre-07',
    text: '確認手稻滑雪場教練預約憑證',
    tip: 'Day 3 上午 09:30 奧林匹亞區集合開滑',
    checked: false,
  },
  {
    id: 'pre-08',
    text: '信用卡',
    tip: '海外消費回饋高的，或切換權益',
    checked: false,
  },
]

export const packingListCategories: PackingCategory[] = [
  {
    id: 'pack-cat-01',
    categoryName: '防寒穿搭 (極致洋蔥式)',
    items: [
      { id: 'p1-1', text: '防風防水羽絨長大衣 / 保暖防寒外套', checked: false },
      { id: 'p1-2', text: '高領排汗保暖發熱衣（內層 3～4 件）', checked: false },
      { id: 'p1-3', text: '刷毛羊毛保暖中層衣 / 針織衫', checked: false },
      { id: 'p1-4', text: '防風防潑水長褲 / 保暖刷毛內搭褲', checked: false },
      { id: 'p1-5', text: '防水防滑黃金大底雪靴（刻紋深、防結冰滑倒）', checked: false },
      { id: 'p1-6', text: '羊毛保暖圍巾、毛帽（遮耳）、觸控保暖手套', checked: false },
    ],
  },
  {
    id: 'pack-cat-02',
    categoryName: '手稻滑雪專用配備',
    items: [
      { id: 'p2-1', text: '專業防風防雪護目鏡', checked: false },
      { id: 'p2-2', text: '保暖防風防雪滑雪手套', checked: false },
      { id: 'p2-3', text: '吸濕排汗滑雪專用長筒厚襪（2～3 雙）', checked: false },
      { id: 'p2-4', text: '防寒護耳面罩 / 圍脖', checked: false },
      { id: 'p2-5', text: '防撞防摔褲 / 護膝 / 護手', checked: false },
      { id: 'p2-6', text: '雪衣 / 雪褲', checked: false },
    ],
  },
  {
    id: 'pack-cat-03',
    categoryName: '隨身藥品與護理',
    items: [
      { id: 'p3-1', text: '高保濕面霜、護唇膏', checked: false },
      { id: 'p3-2', text: '暖暖包', checked: false },
      { id: 'p3-3', text: '個人常備藥（止痛藥、感冒藥、腸胃藥、暈車藥）', checked: false },
      { id: 'p3-4', text: '人工淚液 / 眼藥水', checked: false },
    ],
  },
  {
    id: 'pack-cat-04',
    categoryName: '電器與旅行配件',
    items: [
      { id: 'p4-1', text: '行動電源', checked: false },
      { id: 'p4-2', text: '充電頭＋各規格充電線', checked: false },
      { id: 'p4-3', text: '可折疊輕量行李袋', checked: false },
      { id: 'p4-4', text: '便攜行李電子秤', checked: false },
    ],
  },
]
