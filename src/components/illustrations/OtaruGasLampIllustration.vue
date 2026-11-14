<script setup lang="ts">
// Otaru Canal Gas Lamps & Historic Stone Warehouse
</script>

<template>
  <div class="otaru-illustration-wrapper anim-pulse" aria-label="小樽運河與煤氣燈插圖">
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" class="otaru-svg">
      <defs>
        <linearGradient
          id="otaruSky"
          x1="200"
          y1="0"
          x2="200"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#1E2830" />
          <stop offset="45%" stop-color="#3A4D5C" />
          <stop offset="85%" stop-color="#A59D92" />
        </linearGradient>
        <linearGradient
          id="waterReflect"
          x1="200"
          y1="200"
          x2="200"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#2D3C47" />
          <stop offset="100%" stop-color="#182229" />
        </linearGradient>
      </defs>

      <!-- Frame & Twilight Sky -->
      <rect width="400" height="300" rx="6" fill="url(#otaruSky)" />

      <!-- Historic Stone Warehouses (Otaru Canal) -->
      <g opacity="0.9">
        <!-- Warehouse 1 -->
        <polygon points="40,110 80,85 120,110 120,200 40,200" fill="#47433F" />
        <rect x="55" y="125" width="20" height="28" fill="#242220" />
        <rect x="85" y="125" width="20" height="28" fill="#242220" />
        <!-- Snow on Roof -->
        <polygon points="35,110 80,82 125,110 120,114 80,88 40,114" fill="#FAF8F5" />

        <!-- Warehouse 2 (Larger with dormer window) -->
        <polygon points="120,100 180,68 240,100 240,200 120,200" fill="#3A3835" />
        <polygon points="115,100 180,65 245,100 240,105 180,72 120,105" fill="#FAF8F5" />
        <rect x="145" y="120" width="24" height="34" fill="#242220" />
        <rect x="190" y="120" width="24" height="34" fill="#242220" />
        <circle cx="180" cy="90" r="8" fill="#C28741" opacity="0.8" />

        <!-- Warehouse 3 (Right) -->
        <polygon points="240,115 285,90 330,115 330,200 240,200" fill="#47433F" />
        <polygon points="235,115 285,87 335,115 330,119 285,93 240,119" fill="#FAF8F5" />
      </g>

      <!-- Snow Covered Canal Promenade -->
      <rect x="0" y="195" width="400" height="15" fill="#FAF8F5" />

      <!-- Canal Water Body -->
      <rect x="0" y="210" width="400" height="90" fill="url(#waterReflect)" />

      <!-- Water Reflections of Gas Lamps -->
      <g opacity="0.45">
        <ellipse cx="140" cy="240" rx="14" ry="4" fill="#E8B86D" />
        <ellipse cx="140" cy="255" rx="22" ry="3" fill="#C28741" />
        <ellipse cx="280" cy="245" rx="16" ry="4" fill="#E8B86D" />
        <ellipse cx="280" cy="260" rx="24" ry="3" fill="#C28741" />
      </g>

      <!-- Gas Lamp Post 1 (Left foreground) -->
      <g transform="translate(125, 140)">
        <line
          x1="15"
          y1="18"
          x2="15"
          y2="70"
          stroke="#182229"
          stroke-width="3"
          stroke-linecap="round"
        />
        <polygon points="8,18 22,18 24,6 6,6" fill="#182229" />
        <polygon points="9,6 21,6 15,1" fill="#182229" />
        <!-- Amber Fire Core -->
        <circle cx="15" cy="12" r="8" fill="#C28741" opacity="0.4" />
        <circle cx="15" cy="12" r="3.5" fill="#E8B86D" />
        <circle cx="15" cy="12" r="1.5" fill="#FAF8F5" />
      </g>

      <!-- Gas Lamp Post 2 (Right foreground) -->
      <g transform="translate(265, 145)">
        <line
          x1="15"
          y1="18"
          x2="15"
          y2="65"
          stroke="#182229"
          stroke-width="3"
          stroke-linecap="round"
        />
        <polygon points="8,18 22,18 24,6 6,6" fill="#182229" />
        <polygon points="9,6 21,6 15,1" fill="#182229" />
        <circle cx="15" cy="12" r="8" fill="#C28741" opacity="0.4" />
        <circle cx="15" cy="12" r="3.5" fill="#E8B86D" />
        <circle cx="15" cy="12" r="1.5" fill="#FAF8F5" />
      </g>

      <!-- Falling Snowflakes -->
      <g fill="#FAF8F5" opacity="0.7">
        <circle cx="70" cy="50" r="1.5" />
        <circle cx="150" cy="35" r="2" />
        <circle cx="220" cy="55" r="1.2" />
        <circle cx="310" cy="30" r="1.8" />
        <circle cx="370" cy="65" r="1.5" />
        <circle cx="90" cy="160" r="1.5" />
        <circle cx="320" cy="140" r="1.2" />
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
        Otaru Canal · 63 Gas Lamps
      </text>
    </svg>
  </div>
</template>

<style scoped>
.otaru-illustration-wrapper {
  width: 100%;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-mist-border);
  background: var(--color-cream-pure);
}

.otaru-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
