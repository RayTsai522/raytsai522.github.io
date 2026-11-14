<script setup lang="ts">
// JR Rapid Airport Train & Snowfield
</script>

<template>
  <div class="train-illustration-wrapper anim-pulse" aria-label="JR 快速機場號列車插圖">
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" class="train-svg">
      <defs>
        <linearGradient
          id="trainSky"
          x1="200"
          y1="0"
          x2="200"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#4A5C68" />
          <stop offset="60%" stop-color="#728490" />
          <stop offset="100%" stop-color="#E8E2D8" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" rx="6" fill="url(#trainSky)" />

      <!-- Distant Hills -->
      <path d="M0 160Q120 130 240 165T400 150V300H0V160Z" fill="#FAF8F5" opacity="0.6" />
      <path d="M-20 190Q140 170 280 200T420 185V300H-20V190Z" fill="#FAF8F5" />

      <!-- Railway Tracks -->
      <g stroke="#3E515E" stroke-width="2.5">
        <line x1="0" y1="230" x2="400" y2="230" />
        <line x1="0" y1="240" x2="400" y2="240" />
      </g>
      <!-- Sleepers / Ties -->
      <g stroke="#242220" stroke-width="1.5" opacity="0.5">
        <line x1="20" y1="227" x2="20" y2="243" />
        <line x1="60" y1="227" x2="60" y2="243" />
        <line x1="100" y1="227" x2="100" y2="243" />
        <line x1="140" y1="227" x2="140" y2="243" />
        <line x1="180" y1="227" x2="180" y2="243" />
        <line x1="220" y1="227" x2="220" y2="243" />
        <line x1="260" y1="227" x2="260" y2="243" />
        <line x1="300" y1="227" x2="300" y2="243" />
        <line x1="340" y1="227" x2="340" y2="243" />
        <line x1="380" y1="227" x2="380" y2="243" />
      </g>

      <!-- JR 733 Series Rapid Airport Train Body -->
      <g transform="translate(60, 165)">
        <!-- Train Shadow -->
        <rect x="10" y="62" width="280" height="5" rx="2" fill="#242220" opacity="0.2" />

        <!-- Car 1 (Engine Front) -->
        <path
          d="M160 8L270 8C280 8 286 16 288 32L290 62H160V8Z"
          fill="#FAF8F5"
          stroke="#3E515E"
          stroke-width="1.5"
        />
        <!-- Front Aerodynamic Windshield -->
        <polygon points="268,14 282,14 286,34 268,34" fill="#242220" />
        <!-- Headlights -->
        <circle cx="284" cy="50" r="3" fill="#E8B86D" />

        <!-- JR Green & Blue Stripes -->
        <rect x="160" y="44" width="128" height="4" fill="#445E53" />
        <rect x="160" y="48" width="128" height="3" fill="#3E515E" />

        <!-- Passenger Windows Car 1 -->
        <rect x="170" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="195" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="220" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="245" y="20" width="18" height="14" rx="2" fill="#3E515E" />

        <!-- Car 2 (u-seat Car 4) -->
        <rect
          x="15"
          y="8"
          width="140"
          height="54"
          rx="2"
          fill="#FAF8F5"
          stroke="#3E515E"
          stroke-width="1.5"
        />
        <!-- u-seat Accent Badge -->
        <rect x="15" y="42" width="140" height="8" fill="#A24338" />
        <text
          x="85"
          y="48"
          font-family="'Plus Jakarta Sans', sans-serif"
          font-size="5"
          font-weight="700"
          fill="#FAF8F5"
          text-anchor="middle"
        >
          u-seat 指定席
        </text>

        <!-- Windows Car 2 -->
        <rect x="25" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="50" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="75" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="100" y="20" width="18" height="14" rx="2" fill="#3E515E" />
        <rect x="125" y="20" width="18" height="14" rx="2" fill="#3E515E" />

        <!-- Bogies / Wheels -->
        <circle cx="45" cy="62" r="5" fill="#242220" />
        <circle cx="120" cy="62" r="5" fill="#242220" />
        <circle cx="190" cy="62" r="5" fill="#242220" />
        <circle cx="260" cy="62" r="5" fill="#242220" />
      </g>

      <!-- Snow Spray Lines -->
      <path d="M350 240Q370 230 390 235" stroke="#FAF8F5" stroke-width="3" stroke-linecap="round" />
      <path d="M360 245Q380 238 395 242" stroke="#FAF8F5" stroke-width="2" stroke-linecap="round" />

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
        JR Rapid Airport · CTS to Sapporo in 38m
      </text>
    </svg>
  </div>
</template>

<style scoped>
.train-illustration-wrapper {
  width: 100%;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-mist-border);
  background: var(--color-cream-pure);
}

.train-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
