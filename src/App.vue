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
        <h1>💌 Avery &amp; Liam</h1>
        <p>Second Date Ranker</p>
      </div>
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
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  width: 100%;
  background: var(--paper);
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
  background: linear-gradient(135deg, var(--pink-500), var(--pink-600));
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
  padding: 16px 16px 24px;
  -webkit-overflow-scrolling: touch;
  width: 100%;
  max-width: 640px;
  margin: 0 auto;

  @media (min-width: 640px) {
    padding: 28px 24px 40px;
  }

  @media (min-width: 1024px) {
    max-width: 880px;
    padding: 32px 32px 48px;
  }

  @media (min-width: 1440px) {
    max-width: 1040px;
  }
}

.tabbar {
  display: flex;
  flex-shrink: 0;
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
    color: var(--pink-600);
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
