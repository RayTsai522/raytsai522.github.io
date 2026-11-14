<script setup lang="ts">
import { accommodations } from '@/data/tripOverview'
</script>

<template>
  <section id="accommodations" class="editorial-section">
    <div class="editorial-container">
      <div class="section-header">
        <span class="section-label">ACCOMMODATIONS</span>
        <h2 class="section-title">旅途之居所</h2>
        <p class="section-subtitle">
          「在狸小路復古街區歇息，在琴似獨棟空間安頓。精準佈局的兩處基地，是抵禦北國冬寒的溫柔避風港。」
        </p>
      </div>

      <div class="stays-grid">
        <div v-for="(stay, sIdx) in accommodations" :key="stay.id" class="stay-card">
          <div class="stay-header">
            <span class="stay-tag">STAY 0{{ sIdx + 1 }} · {{ stay.stayDates }}</span>
            <span class="stay-badge-pill">6 人舒適配置</span>
          </div>

          <h3 class="stay-title-zh">{{ stay.nameZh }}</h3>
          <h4 class="stay-title-en">{{ stay.nameEn }}</h4>

          <div class="stay-details">
            <div class="detail-row">
              <span class="detail-label">詳細地址</span>
              <span class="detail-value">{{ stay.address }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">登記入住</span>
              <span class="detail-value">{{ stay.checkInTime }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">退房時限</span>
              <span class="detail-value">{{ stay.checkOutTime }}</span>
            </div>
          </div>

          <p class="stay-highlight">{{ stay.highlights }}</p>

          <div class="stay-footer">
            <a
              :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.googleMapQuery)}`"
              target="_blank"
              rel="noopener noreferrer"
              class="map-btn"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>在 Google 地圖中開啟導航</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stays-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 860px) {
  .stays-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stay-card {
  background-color: var(--color-cream-pure);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-md);
  padding: 1.75rem 1.6rem;
  box-shadow: var(--shadow-paper);
  display: flex;
  flex-direction: column;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.stay-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-polaroid);
}

.stay-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.stay-tag {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: var(--color-morandi-main);
  font-weight: 600;
  text-transform: uppercase;
}

.stay-badge-pill {
  font-size: 0.7rem;
  background-color: var(--color-morandi-light);
  color: var(--color-morandi-dark);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.stay-title-zh {
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-charcoal-main);
  margin-bottom: 0.15rem;
}

.stay-title-en {
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-style: italic;
  color: var(--color-mist-text);
  margin-bottom: 1.25rem;
}

.stay-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background-color: var(--color-cream-warm);
  border: 1px solid var(--color-mist-border);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1rem;
  margin-bottom: 1.25rem;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  font-size: 0.82rem;
}

@media (min-width: 480px) {
  .detail-row {
    flex-direction: row;
    gap: 0.75rem;
  }
}

.detail-label {
  color: var(--color-mist-text);
  min-width: 65px;
}

.detail-value {
  color: var(--color-charcoal-main);
  font-weight: 500;
}

.stay-highlight {
  font-size: 0.88rem;
  line-height: 1.75;
  color: var(--color-charcoal-light);
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.stay-footer {
  margin-top: auto;
}

.map-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-morandi-dark);
  border: 1px solid var(--color-morandi-main);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  background-color: var(--color-cream-pure);
  transition: all 0.2s ease;
}

.map-btn:hover {
  background-color: var(--color-morandi-dark);
  color: var(--color-cream-pure);
}
</style>
