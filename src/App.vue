<script setup>
import { ref } from 'vue'
import IdeasView from './views/IdeasView.vue'
import TierListView from './views/TierListView.vue'

const tab = ref('ideas')
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <div class="bar-inner">
        <h1 style="animation-delay: 0.2s;">Avery</h1>
        <p style="animation-delay: 0.4s;">&amp;</p>
        <h1 style="animation-delay: 0.6s;">Liam</h1>
        <p style="animation-delay: 1.2s;">Second Date Ranker</p>
      </div>

      <img class="corner-art corner-art--tl" src="https://art.pixilart.com/4fd117737a9fd14.png" alt="" />
      <img class="corner-art corner-art--tr" src="https://static.wikia.nocookie.net/pikuniku/images/8/8c/Piku_is_a_lad.png/revision/latest/thumbnail/width/360/height/360?cb=20251128152832" alt="" />
      <img class="corner-art corner-art--bl" src="https://www.offtrendclub.com/cdn/shop/files/43.png?v=1737764249&width=480" alt="" />
      <img class="corner-art corner-art--br" src="https://ssb.wiki.gallery/images/6/67/Chocobo.png"  alt="" />
    </header>

    <main class="content">
      <IdeasView v-if="tab === 'ideas'" />
      <TierListView v-else />
    </main>

    <nav class="tabbar">
      <div class="bar-inner tab-row">
        <button
          class="tab"
          :class="{ active: tab === 'ideas' }"
          type="button"
          @click="tab = 'ideas'"
        >
          <span class="tab-icon">📝</span>
          <span>Date Ideas</span>
        </button>
        <button
          class="tab"
          :class="{ active: tab === 'tiers' }"
          type="button"
          @click="tab = 'tiers'"
        >
          <span class="tab-icon">🏆</span>
          <span>Tier List</span>
        </button>
      </div>
    </nav>
  </div>
</template>

<style scoped lang="scss">
.shell {
  // Height of the fixed tab bar, incl. the iOS home-indicator inset. .content
  // pads by this so the last row never hides underneath the bar.
  --tabbar-h: calc(60px + env(safe-area-inset-bottom));

  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  width: 100%;
  background: var(--paper);

  @media (min-width: 640px) {
    --tabbar-h: calc(72px + env(safe-area-inset-bottom));
  }
}

// Header and tab bar backgrounds run edge-to-edge; only their
// content lines up with the (responsively widening) content column.
.bar-inner {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;

  @media (min-width: 1024px) {
    max-width: 880px;
  }

  @media (min-width: 1440px) {
    max-width: 1040px;
  }
}

.topbar {
  padding: max(16px, env(safe-area-inset-top)) 20px 12px;
  text-align: center;
  background: linear-gradient(135deg, var(--orange-500), var(--orange-600));
  color: white;
  flex-shrink: 0;

  h1 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.01em;
  }

  p {
    margin: 2px 0 0;
    font-size: 0.8rem;
    opacity: 0.9;
    font-weight: 600;
  }

  @media (min-width: 640px) {
    padding: 28px 24px 22px;

    h1 {
      font-size: 1.6rem;
    }

    p {
      font-size: 0.95rem;
    }
  }
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 16px 16px calc(24px + var(--tabbar-h));
  -webkit-overflow-scrolling: touch;
  width: 100%;
  max-width: 640px;
  margin: 0 auto;

  @media (min-width: 640px) {
    padding: 28px 24px calc(40px + var(--tabbar-h));
  }

  @media (min-width: 1024px) {
    max-width: 880px;
    padding: 32px 32px calc(48px + var(--tabbar-h));
  }

  @media (min-width: 1440px) {
    max-width: 1040px;
  }
}

.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  // Below the splash .topbar (z-index 20 in style.scss), above page content.
  z-index: 10;
  display: flex;
  border-top: 1px solid var(--line);
  background: white;
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-row {
  display: flex;
}

.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 10px 0 8px;
  border: none;
  background: none;
  color: var(--ink-soft);
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;

  .tab-icon {
    font-size: 1.3rem;
  }

  &.active {
    color: var(--orange-600);
  }

  @media (min-width: 640px) {
    padding: 14px 0 12px;
    font-size: 0.8rem;

    .tab-icon {
      font-size: 1.5rem;
    }
  }
}
</style>
