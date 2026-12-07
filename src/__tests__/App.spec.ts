import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('mounts and renders SAPPORO JOURNAL magazine title and core sections', () => {
    const wrapper = mount(App)

    // Magazine Header & Title
    expect(wrapper.text()).toContain('SAPPORO JOURNAL')
    expect(wrapper.text()).toContain('札幌冬日散策特刊')

    // Flight Information
    expect(wrapper.text()).toContain('往返北國航班')
    expect(wrapper.text()).toContain('IT 234')
    expect(wrapper.text()).toContain('IT 235')

    // Daily Itinerary
    expect(wrapper.text()).toContain('每日行程')
    expect(wrapper.text()).toContain('DAY 01')

    // Accommodations
    expect(wrapper.text()).toContain('旅途之居所')
    expect(wrapper.text()).toContain('札幌大通溫德姆花園酒店')
    expect(wrapper.text()).toContain('札幌琴似包棟民宿')

    // Checklists
    expect(wrapper.text()).toContain('行前必備 ＆ 行李清單')
    expect(wrapper.text()).toContain('出發前必辦清單')

    // Culinary
    expect(wrapper.text()).toContain('北海道美饌 ＆ 伴手禮評選')
    expect(wrapper.text()).toContain('22')
  })

  it('filters gourmet items by region and keyword search', async () => {
    const wrapper = mount(App)

    // Initial total count
    const initialCards = wrapper.findAll('.gourmet-card')
    expect(initialCards.length).toBe(22)

    // Filter by Otaru
    const filterButtons = wrapper.findAll('.filter-btn')
    const otaruBtn = filterButtons.find((btn) => btn.text().includes('小樽港町'))
    expect(otaruBtn).toBeDefined()
    await otaruBtn!.trigger('click')

    const otaruCards = wrapper.findAll('.gourmet-card')
    expect(otaruCards.length).toBe(7)

    // Filter by Kotoni
    const kotoniBtn = filterButtons.find((btn) => btn.text().includes('琴似民宿圈'))
    expect(kotoniBtn).toBeDefined()
    await kotoniBtn!.trigger('click')

    const kotoniCards = wrapper.findAll('.gourmet-card')
    expect(kotoniCards.length).toBe(1)
    expect(wrapper.text()).toContain('いただきコッコちゃん')

    // Reset back to ALL
    const allBtn = filterButtons.find((btn) => btn.text().includes('全區精選'))
    await allBtn!.trigger('click')

    // Search keyword in input
    const searchInput = wrapper.find('.search-input')
    await searchInput.setValue('政壽司')

    const searchedCards = wrapper.findAll('.gourmet-card')
    expect(searchedCards.length).toBe(1)
    expect(wrapper.text()).toContain('おたる政寿司')
  })

  it('allows day tab switching in DailyItinerarySection', async () => {
    const wrapper = mount(App)

    // Initially on Day 1
    expect(wrapper.text()).toContain('雪境序曲')

    // Click Day 2 Tab
    const dayButtons = wrapper.findAll('.date-tab-btn')
    expect(dayButtons.length).toBe(6)

    const day2Btn = dayButtons[1]
    expect(day2Btn).toBeDefined()
    await day2Btn!.trigger('click')
    expect(wrapper.text()).toContain('港町藍調')
  })

  it('allows checking checklist items and updates progress', async () => {
    const wrapper = mount(App)

    const checkRows = wrapper.findAll('.check-row')
    expect(checkRows.length).toBeGreaterThan(0)

    const firstRow = checkRows[0]
    expect(firstRow).toBeDefined()
    await firstRow!.trigger('click')

    // The first item should now have box-checked
    expect(wrapper.find('.box-checked').exists()).toBe(true)
  })

  it('toggles mobile menu and closes it on nav item click', async () => {
    // Mock scrollIntoView in jsdom
    window.HTMLElement.prototype.scrollIntoView = () => {}

    const wrapper = mount(App)
    const menuBtn = wrapper.find('.mobile-menu-btn')
    expect(menuBtn.exists()).toBe(true)

    // Open mobile menu
    await menuBtn.trigger('click')
    expect(wrapper.find('.mobile-dropdown').exists()).toBe(true)

    // Click a mobile nav item
    const mobileLink = wrapper.find('.mobile-nav-link')
    expect(mobileLink.exists()).toBe(true)
    await mobileLink.trigger('click')

    // Dropdown should be closed
    expect(wrapper.find('.mobile-dropdown').exists()).toBe(false)
  })
})
