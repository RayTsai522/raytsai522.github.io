<script setup lang="ts">
import { tripOverview } from '@/data/tripOverview'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="magazine-footer">
    <div class="editorial-container footer-inner">
      <div class="colophon-block">
        <span class="colophon-tag">COLOPHON ｜ 刊物後記</span>
        <h2 class="colophon-title">{{ tripOverview.title }}</h2>
        <p class="colophon-desc">
          本特刊為 2026
          年初冬北海道札幌、小樽、手稻六天五夜旅程專屬策劃。所有交通銜接、居所動線、滑雪課表與餐廳席位均以
          6 人同行為情境，秉持極致生活美學與從容節奏編撰。
        </p>
      </div>

      <div class="footer-meta-grid">
        <div class="meta-item">
          <span class="meta-label">發行版本</span>
          <span class="meta-val">{{ tripOverview.edition }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">旅程日期</span>
          <span class="meta-val">{{ tripOverview.dateRange }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">同行成員</span>
          <span class="meta-val">{{ tripOverview.travelersCount }} 位成人同行</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">目的地</span>
          <span class="meta-val">{{ tripOverview.destination }}</span>
        </div>
      </div>

      <div class="footer-bottom">
        <span class="copyright"> © 2026 SAPPORO JOURNAL. ALL RIGHTS RESERVED. </span>
        <button type="button" class="back-top-btn" @click="scrollToTop">
          <span>回到頂端</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.magazine-footer {
  background-color: var(--color-cream-warm);
  border-top: 1px solid var(--color-mist-border);
  padding-top: 4.5rem;
  padding-bottom: 3.5rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.colophon-block {
  max-width: 680px;
}

.colophon-tag {
  display: inline-block;
  font-size: 0.68rem;
  letter-spacing: 0.15em;
  color: var(--color-morandi-main);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.colophon-title {
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
  margin-bottom: 0.85rem;
}

.colophon-desc {
  font-size: 0.88rem;
  line-height: 1.8;
  color: var(--color-charcoal-light);
}

.footer-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  border-top: 1px solid var(--color-mist-border);
  border-bottom: 1px solid var(--color-mist-border);
  padding: 1.5rem 0;
}

@media (min-width: 768px) {
  .footer-meta-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.meta-label {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-mist-text);
}

.meta-val {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.copyright {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--color-mist-text);
}

.back-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: transparent;
  border: 1px solid var(--color-mist-border);
  background-color: var(--color-cream-pure);
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  color: var(--color-charcoal-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-top-btn:hover {
  border-color: var(--color-morandi-main);
  color: var(--color-charcoal-main);
}
</style>
