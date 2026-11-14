<script setup lang="ts">
// Sapporo Teine Ski Resort Olympia Powder Snowboarder
</script>

<template>
  <div class="teine-illustration-wrapper anim-pulse" aria-label="手稻滑雪場與單板滑雪插圖">
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" class="teine-svg">
      <defs>
        <linearGradient
          id="skiSky"
          x1="200"
          y1="0"
          x2="200"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#344654" />
          <stop offset="55%" stop-color="#556A7A" />
          <stop offset="100%" stop-color="#EBE5DC" />
        </linearGradient>
      </defs>

      <!-- Frame & Sky -->
      <rect width="400" height="300" rx="6" fill="url(#skiSky)" />

      <!-- Mountain Peaks (Elevation 1,023m) -->
      <polygon points="40,240 160,80 280,240" fill="#425563" opacity="0.3" />
      <polygon points="160,80 185,115 140,120" fill="#FAF8F5" opacity="0.8" />

      <!-- High Elevation Ridge -->
      <polygon points="180,240 310,95 420,240" fill="#3A4B57" opacity="0.4" />
      <polygon points="310,95 330,125 295,130" fill="#FAF8F5" opacity="0.9" />

      <!-- Cable Car Wire & Gondola -->
      <line
        x1="80"
        y1="120"
        x2="380"
        y2="180"
        stroke="#9B968D"
        stroke-width="1.5"
        stroke-dasharray="4 2"
      />
      <g transform="translate(220, 142)">
        <line x1="12" y1="0" x2="12" y2="8" stroke="#242220" stroke-width="1.5" />
        <rect x="2" y="8" width="20" height="14" rx="2" fill="#A24338" />
        <rect x="5" y="11" width="14" height="6" fill="#FAF8F5" opacity="0.85" />
      </g>

      <!-- Curving Powder Snow Slope -->
      <path d="M0 160C140 170 240 140 400 180V300H0V160Z" fill="#F0EDE8" />
      <path d="M-20 200C120 190 220 220 420 190V300H-20V200Z" fill="#FAF8F5" />

      <!-- Snowboarder Carving Dynamic Figure -->
      <g transform="translate(160, 180)">
        <!-- Snow Spray Arc -->
        <path
          d="M-10 40Q-30 20 -40 0"
          stroke="#FAF8F5"
          stroke-width="4"
          stroke-linecap="round"
          opacity="0.8"
        />
        <path
          d="M-5 45Q-25 30 -35 15"
          stroke="#FAF8F5"
          stroke-width="2.5"
          stroke-linecap="round"
          opacity="0.6"
        />

        <!-- Snowboard -->
        <path d="M-20 42L45 28" stroke="#A24338" stroke-width="5" stroke-linecap="round" />
        <path d="M-18 42L43 28" stroke="#FAF8F5" stroke-width="2" stroke-linecap="round" />

        <!-- Rider Boots & Legs -->
        <line
          x1="-2"
          y1="36"
          x2="6"
          y2="20"
          stroke="#242220"
          stroke-width="4"
          stroke-linecap="round"
        />
        <line
          x1="22"
          y1="32"
          x2="16"
          y2="20"
          stroke="#242220"
          stroke-width="4"
          stroke-linecap="round"
        />

        <!-- Body Torso (crouched into carve) -->
        <line
          x1="11"
          y1="20"
          x2="12"
          y2="6"
          stroke="#445E53"
          stroke-width="7"
          stroke-linecap="round"
        />

        <!-- Arms (balance gesture) -->
        <line
          x1="10"
          y1="8"
          x2="-8"
          y2="-2"
          stroke="#445E53"
          stroke-width="3"
          stroke-linecap="round"
        />
        <line
          x1="14"
          y1="8"
          x2="30"
          y2="4"
          stroke="#445E53"
          stroke-width="3"
          stroke-linecap="round"
        />

        <!-- Helmet & Goggles -->
        <circle cx="12" cy="0" r="5" fill="#3E515E" />
        <rect x="14" y="-2" width="4" height="2.5" rx="1" fill="#C28741" />
      </g>

      <!-- Pine Trees on Edge -->
      <g fill="#445E53">
        <polygon points="50,190 40,215 60,215" />
        <polygon points="50,175 43,195 57,195" />
        <polygon points="75,200 68,220 82,220" />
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
        Sapporo Teine · Olympia Powder 1,023m
      </text>
    </svg>
  </div>
</template>

<style scoped>
.teine-illustration-wrapper {
  width: 100%;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-mist-border);
  background: var(--color-cream-pure);
}

.teine-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
