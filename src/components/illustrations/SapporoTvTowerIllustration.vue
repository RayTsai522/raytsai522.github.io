<script setup lang="ts">
// Sapporo TV Tower & White Illumination in Odori Park
</script>

<template>
  <div class="tower-illustration-wrapper anim-pulse" aria-label="札幌電視塔與大通公園雪景插圖">
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" class="tower-svg">
      <defs>
        <linearGradient
          id="towerSky"
          x1="200"
          y1="0"
          x2="200"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#2D3B45" />
          <stop offset="60%" stop-color="#4C606E" />
          <stop offset="100%" stop-color="#EBE5DC" />
        </linearGradient>
      </defs>

      <!-- Frame & Twilight Sky -->
      <rect width="400" height="300" rx="6" fill="url(#towerSky)" />

      <!-- Falling Snowflakes -->
      <g fill="#FAF8F5" opacity="0.75">
        <circle cx="50" cy="40" r="1.5" />
        <circle cx="110" cy="80" r="2" />
        <circle cx="160" cy="30" r="1" />
        <circle cx="280" cy="60" r="2" />
        <circle cx="340" cy="45" r="1.5" />
        <circle cx="80" cy="140" r="2" />
        <circle cx="320" cy="120" r="1.5" />
      </g>

      <!-- Snowdrifts in Odori Park -->
      <path d="M0 210C100 195 240 225 400 205V300H0V210Z" fill="#F4EFEA" />
      <path d="M0 240C120 230 260 250 400 235V300H0V240Z" fill="#FAF8F5" />

      <!-- Crystal Illumination Arches (White Illumination) -->
      <g stroke="#E8B86D" stroke-width="1.5" opacity="0.8">
        <path d="M40 250Q70 215 100 250" fill="none" stroke-dasharray="3 3" />
        <path d="M300 250Q330 215 360 250" fill="none" stroke-dasharray="3 3" />
        <circle cx="70" cy="225" r="3" fill="#C28741" />
        <circle cx="330" cy="225" r="3" fill="#C28741" />
      </g>

      <!-- Sapporo TV Tower Silhouette -->
      <g transform="translate(170, 40)">
        <!-- Antenna Spire -->
        <line x1="30" y1="0" x2="30" y2="35" stroke="#A24338" stroke-width="2" />
        <circle cx="30" cy="4" r="3.5" fill="#FAF8F5" />
        <!-- Observation Deck Upper -->
        <polygon points="22,35 38,35 42,52 18,52" fill="#242220" />
        <!-- Observation Deck Main -->
        <rect x="15" y="52" width="30" height="24" rx="2" fill="#3E515E" />
        <rect x="20" y="58" width="20" height="12" rx="1" fill="#FAF8F5" opacity="0.9" />
        <text
          x="30"
          y="67"
          font-family="'Plus Jakarta Sans', sans-serif"
          font-size="7"
          font-weight="700"
          fill="#242220"
          text-anchor="middle"
        >
          16:00
        </text>
        <!-- Lattice Truss Body -->
        <polygon points="18,76 42,76 52,145 8,145" fill="#A24338" />
        <line x1="18" y1="76" x2="52" y2="145" stroke="#FAF8F5" stroke-width="1" opacity="0.5" />
        <line x1="42" y1="76" x2="8" y2="145" stroke="#FAF8F5" stroke-width="1" opacity="0.5" />
        <!-- Base Arch Support -->
        <line
          x1="8"
          y1="145"
          x2="2"
          y2="200"
          stroke="#3E515E"
          stroke-width="4"
          stroke-linecap="round"
        />
        <line
          x1="52"
          y1="145"
          x2="58"
          y2="200"
          stroke="#3E515E"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path d="M12 200Q30 170 48 200" stroke="#3E515E" stroke-width="3" fill="none" />
      </g>

      <!-- Evergreen Pine Trees -->
      <g fill="#445E53">
        <polygon points="120,240 108,265 132,265" />
        <polygon points="120,225 112,245 128,245" />
        <polygon points="280,240 268,265 292,265" />
        <polygon points="280,225 272,245 288,245" />
      </g>

      <!-- Caption -->
      <text
        x="20"
        y="285"
        font-family="'Cormorant Garamond', serif"
        font-size="11"
        font-style="italic"
        fill="#9B968D"
        letter-spacing="1"
      >
        Sapporo TV Tower · Magic Hour
      </text>
    </svg>
  </div>
</template>

<style scoped>
.tower-illustration-wrapper {
  width: 100%;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-mist-border);
  background: var(--color-cream-pure);
}

.tower-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
