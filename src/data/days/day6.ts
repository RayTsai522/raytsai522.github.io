import type { DayPlan } from '@/types/itinerary'
import { flightOutbound } from '../tripOverview'

export const day6Data: DayPlan = {
  day: 6,
  date: '2026-12-16',
  weekday: '週三 Wednesday',
  themeEn: 'Echoes of Snow & Homeward Flight',
  themeZh: '雪國餘韻 ｜ 琴似直達機場・甜點巡禮與平安歸途',
  quote:
    '推著沉甸甸的戰利品與滿腔美好回憶，我們在電車窗外的白雪中告別北國。這座冬日之城，將永遠在記憶深處亮起微光。',
  flight: flightOutbound,
  accommodationName: '已退房返台 (Depart for Taiwan)',
  transitNotes: [
    {
      title: '神級直達車：琴似 ➔ 新千歲機場',
      badge: 'JR 函館本線・千歲線直通',
      desc: '08:22 琴似站直達機場 B1F（51 分鐘，免在札幌站換月台搬大行李）。刷 Suica 1,400 日圓。',
      cost: '1,400 日圓 / 人',
    },
  ],
  milestones: [
    {
      id: 'd6-m1',
      time: '08:00 - 08:15',
      tag: 'CHECK OUT',
      titleZh: '琴似包棟民宿退房 ｜ 步行 2 分鐘抵達 JR 琴似站東口',
      titleEn: 'Kotoni Homestay Check-out & 2-Min Walk',
      desc: '鑰匙歸位完成退房，推行李箱步行 2 分鐘平緩人行道直達 JR 琴似站東口。',
      transitType: 'walk',
    },
    {
      id: 'd6-m2',
      time: '08:22 - 09:13',
      tag: 'AIRPORT TRAIN',
      titleZh: '神級直達列車 ｜ 琴似站直通新千歲機場（免搬行李轉車）',
      titleEn: 'Direct Airport Train from Kotoni to CTS',
      desc: '搭乘 08:22 琴似發車之直通普通車（車資 1,400 日圓），一坐到底直達機場，免在札幌站搬行李換月台。',
      mustVisit: true,
      transitType: 'jr',
    },
    {
      id: 'd6-m3',
      time: '09:15 - 09:50',
      tag: 'FLIGHT CHECK IN',
      titleZh: '搶頭香報到託運 ｜ 國際線 3F 虎航 IT 235 開櫃首批辦理',
      titleEn: 'Tigerair IT 235 Check-in & Baggage Drop',
      desc: '09:13 抵達機場 B1F 搭電梯直上 3F，09:25 虎航一開櫃排第一組迅速託運，一身輕鬆！',
      transitType: 'flight',
    },
    {
      id: 'd6-m4',
      time: '09:50 - 10:45',
      tag: 'AIRPORT SWEETS',
      titleZh: '全日最強機場商場 ｜ 國內線 2F 夢幻甜點巡禮與最後補貨',
      titleEn: 'Kinotoya Cheese Tart & Airport Souvenir Walk',
      desc: '朝聖 Kinotoya 全日機場第一名「極上牛乳霜淇淋」與剛出爐「半熟起司塔」，把握最後免稅補貨機會。',
      mustVisit: true,
      transitType: 'walk',
    },
    {
      id: 'd6-m5',
      time: '10:45 - 15:35',
      tag: 'SAFE FLIGHT',
      titleZh: '出境安檢 ＆ 11:55 起飛 ｜ 平安返抵台北桃園機場 (TPE)',
      titleEn: 'Boarding & Safe Landing in Taipei',
      desc: '11:25 開始登機，11:55 台灣虎航 IT 235 準時起飛，於 15:35 平安降落桃園機場，旅程圓滿落幕！',
      transitType: 'flight',
    },
  ],
}
