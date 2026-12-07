<script setup lang="ts">
import { ref } from 'vue'
import { useCountdown } from '@/composables/useCountdown'

const { days, isDeparted } = useCountdown()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: '特刊概覽', href: '#overview' },
  { label: '航班資訊', href: '#flights' },
  { label: '每日行程', href: '#itinerary' },
  { label: '旅居所', href: '#accommodations' },
  { label: '準備清單', href: '#checklists' },
  { label: '美饌指南', href: '#gourmet' },
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleNavClick = (event: MouseEvent, href: string) => {
  event.preventDefault()
  closeMobileMenu()
  const target = document.querySelector(href)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.pushState(null, '', href)
  }
}
</script>

<template>
  <header class="magazine-navbar">
    <div class="editorial-container nav-inner">
      <a href="#overview" class="nav-brand" @click="handleNavClick($event, '#overview')">
        <span class="brand-vol">VOL. 01</span>
        <span class="brand-title">SAPPORO JOURNAL</span>
      </a>

      <!-- Desktop Nav Links -->
      <nav class="nav-links-desktop" aria-label="主要導覽">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="nav-link-item"
          @click="handleNavClick($event, link.href)"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Countdown Badge & Mobile Toggle -->
      <div class="nav-actions">
        <div class="countdown-pill" title="2026-12-11 出發倒數">
          <span class="pill-dot"></span>
          <span v-if="!isDeparted" class="pill-text"
            ><span class="pill-prefix">距出發 </span><strong>{{ days }}</strong> 天</span
          >
          <span v-else class="pill-text">旅程進行中</span>
        </div>

        <button
          type="button"
          class="mobile-menu-btn"
          :aria-expanded="isMobileMenuOpen"
          aria-label="開啟選單"
          @click="toggleMobileMenu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <g v-if="!isMobileMenuOpen">
              <line x1="3" y1="6" x2="21" y2="6" stroke-linecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" stroke-linecap="round" />
              <line x1="3" y1="18" x2="21" y2="18" stroke-linecap="round" />
            </g>
            <g v-else>
              <line x1="18" y1="6" x2="6" y2="18" stroke-linecap="round" />
              <line x1="6" y1="6" x2="18" y2="18" stroke-linecap="round" />
            </g>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown Menu -->
    <transition name="menu-fade">
      <div v-if="isMobileMenuOpen" class="mobile-dropdown">
        <div class="editorial-container mobile-dropdown-inner">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="mobile-nav-link"
            @click="handleNavClick($event, link.href)"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.magazine-navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(250, 248, 245, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-mist-border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
  gap: 0.5rem;
}

.nav-brand {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  min-width: 0;
  flex-shrink: 1;
}

.brand-vol {
  font-family: var(--font-sans);
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  padding: 0.15rem 0.45rem;
  border-radius: var(--radius-sm);
  background-color: var(--color-morandi-light);
  color: var(--color-morandi-main);
  font-weight: 600;
  flex-shrink: 0;
}

.brand-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-charcoal-main);
  white-space: nowrap;
}

.nav-links-desktop {
  display: none;
  gap: 1.75rem;
}

@media (min-width: 860px) {
  .nav-links-desktop {
    display: flex;
  }
}

.nav-link-item {
  font-size: 0.88rem;
  color: var(--color-charcoal-light);
  letter-spacing: 0.05em;
  position: relative;
  padding: 0.25rem 0;
}

.nav-link-item:hover {
  color: var(--color-morandi-dark);
}

.nav-link-item::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background-color: var(--color-morandi-main);
  transition: width 0.25s ease;
}

.nav-link-item:hover::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
}

.countdown-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  padding: 0.28rem 0.65rem;
  border-radius: 9999px;
  box-shadow: 0 1px 3px rgba(36, 34, 32, 0.04);
  white-space: nowrap;
  flex-shrink: 0;
}

.pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-amber-gold);
  flex-shrink: 0;
}

.pill-text {
  font-size: 0.78rem;
  letter-spacing: 0.02em;
  color: var(--color-charcoal-main);
  white-space: nowrap;
}

@media (max-width: 480px) {
  .brand-title {
    font-size: 1.08rem;
    letter-spacing: 0.04em;
  }
  .brand-vol {
    display: none;
  }
  .nav-actions {
    gap: 0.45rem;
  }
  .countdown-pill {
    padding: 0.22rem 0.5rem;
    gap: 0.3rem;
  }
  .pill-text {
    font-size: 0.72rem;
  }
}

@media (max-width: 360px) {
  .pill-prefix {
    display: none;
  }
  .brand-title {
    font-size: 0.98rem;
  }
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-charcoal-main);
  cursor: pointer;
  padding: 0.35rem;
}

@media (min-width: 860px) {
  .mobile-menu-btn {
    display: none;
  }
}

.mobile-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: rgba(250, 248, 245, 0.98);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--color-mist-border);
  box-shadow: 0 14px 28px rgba(36, 34, 32, 0.12);
}

.mobile-dropdown-inner {
  display: flex;
  flex-direction: column;
  padding-top: 1rem;
  padding-bottom: 1.25rem;
  gap: 0.75rem;
}

.mobile-nav-link {
  font-size: 0.95rem;
  color: var(--color-charcoal-main);
  padding: 0.5rem 0;
  border-bottom: 1px dashed var(--color-mist-light);
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
