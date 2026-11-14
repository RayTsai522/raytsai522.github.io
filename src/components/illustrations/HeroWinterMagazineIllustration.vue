<script setup lang="ts">
// Sapporo Winter Landscape Hero Cover Illustration
</script>

<template>
  <div class="hero-illustration-wrapper anim-float" aria-label="北海道冬日誌封面手繪插圖">
    <svg
      viewBox="0 0 680 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="hero-svg"
      role="img"
    >
      <defs>
        <linearGradient
          id="twilightSky"
          x1="340"
          y1="0"
          x2="340"
          y2="400"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#3E515E" />
          <stop offset="45%" stop-color="#5E7382" />
          <stop offset="78%" stop-color="#E2DCD3" />
          <stop offset="100%" stop-color="#FAF8F5" />
        </linearGradient>
        <linearGradient
          id="snowSlope"
          x1="0"
          y1="200"
          x2="680"
          y2="400"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="#FAF8F5" />
          <stop offset="100%" stop-color="#ECE7E0" />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <!-- Background Canvas Frame -->
      <rect width="680" height="400" rx="8" fill="url(#twilightSky)" />

      <!-- Subtle Stars / Snow Dust -->
      <g opacity="0.6">
        <circle cx="120" cy="45" r="1.5" fill="#FAF8F5" />
        <circle cx="210" cy="70" r="1.2" fill="#FAF8F5" />
        <circle cx="280" cy="35" r="1.8" fill="#FAF8F5" />
        <circle cx="430" cy="55" r="1.4" fill="#FAF8F5" />
        <circle cx="560" cy="40" r="1.6" fill="#FAF8F5" />
        <circle cx="620" cy="85" r="1.2" fill="#FAF8F5" />
      </g>

      <!-- Distant Teine Mountain Peaks -->
      <path
        d="M20 280L140 130L260 270L380 110L520 280L660 160L720 300L720 400L0 400Z"
        fill="#4A5C68"
        opacity="0.25"
      />
      <path d="M140 130L170 170L120 180Z" fill="#FAF8F5" opacity="0.8" />
      <path d="M380 110L420 165L350 175Z" fill="#FAF8F5" opacity="0.85" />

      <!-- Middle Ground Snow Drifts -->
      <path
        d="M0 240C160 210 280 260 440 220C560 190 640 230 680 240V400H0V240Z"
        fill="url(#snowSlope)"
        opacity="0.9"
      />

      <!-- Sapporo TV Tower Silhouette -->
      <g transform="translate(190, 100)" opacity="0.85">
        <!-- Spire -->
        <line x1="25" y1="0" x2="25" y2="25" stroke="#A24338" stroke-width="2" />
        <circle cx="25" cy="4" r="3" fill="#C28741" />
        <!-- Top Platform -->
        <polygon points="20,25 30,25 34,40 16,40" fill="#3E515E" />
        <!-- Main Shaft -->
        <polygon points="17,40 33,40 38,95 12,95" fill="#A24338" />
        <!-- Clock Panel -->
        <rect x="18" y="55" width="14" height="14" rx="2" fill="#FAF8F5" />
        <circle cx="25" cy="62" r="4" fill="#242220" />
        <!-- Lower Legs -->
        <line x1="12" y1="95" x2="4" y2="150" stroke="#3E515E" stroke-width="3" />
        <line x1="38" y1="95" x2="46" y2="150" stroke="#3E515E" stroke-width="3" />
        <line x1="10" y1="120" x2="40" y2="120" stroke="#3E515E" stroke-width="2" />
      </g>

      <!-- Cable Car Line on Mountain -->
      <g opacity="0.7">
        <line
          x1="420"
          y1="140"
          x2="620"
          y2="210"
          stroke="#9B968D"
          stroke-width="1.5"
          stroke-dasharray="4 2"
        />
        <!-- Gondola 1 -->
        <rect x="490" y="163" width="16" height="11" rx="2" fill="#A24338" />
        <line x1="498" y1="158" x2="498" y2="163" stroke="#242220" stroke-width="1" />
        <rect x="493" y="166" width="10" height="4" fill="#FAF8F5" opacity="0.9" />
      </g>

      <!-- Pine Trees in Fresh Snow -->
      <g fill="#445E53">
        <!-- Tree 1 -->
        <polygon points="90,260 80,285 100,285" />
        <polygon points="90,245 82,265 98,265" />
        <polygon points="90,230 84,250 96,250" />
        <!-- Snow on Tree 1 -->
        <path d="M85 250Q90 246 95 250" stroke="#FAF8F5" stroke-width="2" stroke-linecap="round" />
        <path d="M82 265Q90 260 98 265" stroke="#FAF8F5" stroke-width="2" stroke-linecap="round" />

        <!-- Tree 2 (Smaller) -->
        <polygon points="120,270 112,290 128,290" />
        <polygon points="120,255 114,272 126,272" />

        <!-- Tree 3 (Right side) -->
        <polygon points="570,250 558,280 582,280" />
        <polygon points="570,235 560,255 580,255" />
        <polygon points="570,220 563,240 577,240" />
      </g>

      <!-- Otaru Gas Lamp in Foreground -->
      <g transform="translate(420, 210)">
        <line
          x1="15"
          y1="20"
          x2="15"
          y2="120"
          stroke="#242220"
          stroke-width="3.5"
          stroke-linecap="round"
        />
        <line
          x1="11"
          y1="120"
          x2="19"
          y2="120"
          stroke="#242220"
          stroke-width="5"
          stroke-linecap="round"
        />
        <polygon points="8,20 22,20 25,6 5,6" fill="#242220" />
        <polygon points="10,6 20,6 15,0" fill="#242220" />
        <!-- Warm Glow Flame -->
        <circle cx="15" cy="14" r="10" fill="#C28741" opacity="0.35" filter="url(#softGlow)" />
        <circle cx="15" cy="14" r="4.5" fill="#E8B86D" />
        <circle cx="15" cy="14" r="2" fill="#FAF8F5" />
      </g>

      <!-- Snowdrifts in Foreground -->
      <path
        d="M-20 330C120 310 240 340 380 320C520 300 620 330 700 325V400H-20V330Z"
        fill="#FAF8F5"
      />

      <!-- Editorial Frame Borders & Markings -->
      <rect
        x="12"
        y="12"
        width="656"
        height="376"
        rx="4"
        stroke="#FAF8F5"
        stroke-opacity="0.4"
        stroke-width="1"
      />
      <text
        x="28"
        y="32"
        font-family="'Plus Jakarta Sans', sans-serif"
        font-size="11"
        font-weight="600"
        fill="#FAF8F5"
        letter-spacing="3"
        opacity="0.9"
      >
        SAPPORO JOURNAL 01
      </text>
      <text
        x="652"
        y="32"
        text-anchor="end"
        font-family="'Plus Jakarta Sans', sans-serif"
        font-size="10"
        fill="#FAF8F5"
        letter-spacing="2"
        opacity="0.8"
      >
        DEC 11 - DEC 16, 2026
      </text>
    </svg>
  </div>
</template>

<style scoped>
.hero-illustration-wrapper {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-polaroid);
  border: 1px solid var(--color-mist-border);
  background: var(--color-cream-pure);
}

.hero-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
