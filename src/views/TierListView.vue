<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import draggable from 'vuedraggable'
import { toPng } from 'html-to-image'
import { TIERS, useDateIdeas } from '../composables/useDateIdeas'

const { ideas, daysLabel } = useDateIdeas()

const TIER_META = {
  S: { label: 'S', name: 'Must date', color: 'var(--tier-s)' },
  A: { label: 'A', name: 'Love it', color: 'var(--tier-a)' },
  B: { label: 'B', name: 'Good idea', color: 'var(--tier-b)' },
  C: { label: 'C', name: 'Maybe', color: 'var(--tier-c)' },
  D: { label: 'D', name: 'Not feeling it', color: 'var(--tier-d)' },
}

const pool = reactive({ unranked: [], S: [], A: [], B: [], C: [], D: [] })

function rebuildPool() {
  for (const key of Object.keys(pool)) pool[key].length = 0
  for (const idea of ideas.value) {
    const key = idea.tier && TIERS.includes(idea.tier) ? idea.tier : 'unranked'
    pool[key].push(idea)
  }
}
rebuildPool()

watch(
  pool,
  () => {
    for (const key of ['unranked', ...TIERS]) {
      for (const idea of pool[key]) {
        idea.tier = key === 'unranked' ? null : key
      }
    }
  },
  { deep: true },
)

const hasIdeas = computed(() => ideas.value.length > 0)

const captureRef = ref(null)
const exporting = ref(false)
const shareStatus = ref('')

  async function shareImage() {
    if (!captureRef.value || exporting.value) return
    exporting.value = true
    shareStatus.value = ''
    await nextTick()
    try {
      const dataUrl = await toPng(captureRef.value, {
        pixelRatio: 2,
        backgroundColor: '#1e071e',
      })

    if (navigator.share && navigator.canShare) {
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File([blob], 'second-date-tier-list.png', { type: 'image/png' })
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Our Second Date Tier List',
          text: 'Here is how I ranked our date ideas',
        })
        shareStatus.value = 'Shared!'
        return
      }
    }

    const link = document.createElement('a')
    link.download = 'second-date-tier-list.png'
    link.href = dataUrl
    link.click()
    shareStatus.value = 'Image downloaded — send it to Liam!'
  } catch (err) {
    if (err && err.name === 'AbortError') return
    console.error(err)
    shareStatus.value = 'Something went wrong creating the image, try again.'
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <div class="tierlist">
    <button class="share-btn" type="button" :disabled="!hasIdeas || exporting" @click="shareImage">
      {{ exporting ? 'Creating image…' : '📸 Share tier list with Liam' }}
    </button>
    <p v-if="shareStatus" class="share-status">{{ shareStatus }}</p>

    <p v-if="!hasIdeas" class="empty">
      Add some date ideas on the "Date Ideas" tab first, then come rank them here!
    </p>

    <template v-else>
      <div ref="captureRef" class="capture">
        <p class="capture-title">Avery's Second Date Tier List</p>
        <div v-for="tier in TIERS" :key="tier" class="tier-row" :style="{ '--tier-color': TIER_META[tier].color }">
          <div class="tier-label">
            <span class="tier-letter">{{ TIER_META[tier].label }}</span>
            <span class="tier-name">{{ TIER_META[tier].name }}</span>
          </div>
          <draggable
            v-model="pool[tier]"
            item-key="id"
            class="tier-drop"
            group="dates"
            :animation="180"
            ghost-class="ghost-card"
          >
            <template #item="{ element }">
              <div class="idea-chip">
                <span>{{ element.name }}</span>
                <span class="chip-days">{{ daysLabel(element.days) }}</span>
              </div>
            </template>
          </draggable>
        </div>
      </div>

      <div class="unranked-section">
        <h2>Still deciding</h2>
        <p class="hint">Drag an idea up into a tier row above.</p>
        <draggable
          v-model="pool.unranked"
          item-key="id"
          class="unranked-drop"
          group="dates"
          :animation="180"
          ghost-class="ghost-card"
        >
          <template #item="{ element }">
            <div class="idea-chip unranked-chip">
              <span>{{ element.name }}</span>
              <span class="chip-days">{{ daysLabel(element.days) }}</span>
            </div>
          </template>
        </draggable>
        <p v-if="pool.unranked.length === 0" class="empty small">
          Every idea has been ranked
        </p>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
.tierlist {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.share-btn {
  border: none;
  border-radius: 12px;
  padding: 14px;
  background: var(--orange-600);
  color: white;
  font-weight: 800;
  font-size: 0.95rem;

  &:disabled {
    background: var(--orange-300);
  }
}

.share-status {
  text-align: center;
  font-size: 0.8rem;
  color: var(--ink-soft);
  margin: -6px 0 0;
}

.empty {
  color: var(--ink-soft);
  font-size: 0.9rem;
  text-align: center;
  padding: 24px 8px;

  &.small {
    padding: 12px 8px;
  }
}

.capture {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .capture-title {
    margin: 0 0 4px;
    text-align: center;
    font-weight: 800;
    font-size: 0.95rem;
    color: var(--orange-600);
  }

  .tier-row {
    display: flex;
    border: 1.5px solid var(--line);
    border-radius: 12px;
    overflow: hidden;
    min-height: 56px;

    @media (min-width: 640px) {
      min-height: 72px;
      border-radius: 14px;
    }

    .tier-label {
      flex-shrink: 0;
      width: 56px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: var(--tier-color);
      color: white;
      padding: 6px 2px;
      text-align: center;

      .tier-letter {
        font-size: 1.3rem;
        font-weight: 900;
        line-height: 1;
      }

      .tier-name {
        font-size: 0.55rem;
        font-weight: 700;
        margin-top: 2px;
        line-height: 1.1;
      }

      @media (min-width: 640px) {
        width: 76px;

        .tier-letter {
          font-size: 1.6rem;
        }

        .tier-name {
          font-size: 0.65rem;
        }
      }
    }

    .tier-drop {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
      align-content: flex-start;
      gap: 6px;
      padding: 8px;
      min-height: 56px;
      background: white;

      @media (min-width: 640px) {
        gap: 8px;
        padding: 12px;
        min-height: 72px;
      }
    }
  }
}

.idea-chip {
  // Name over days, in both the tier rows and the unranked pool, so the
  // exported PNG carries the same info as the on-screen card.
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  background: var(--orange-100);
  border: 1px solid var(--orange-300);
  color: var(--ink);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 8px 10px;
  border-radius: 10px;
  cursor: grab;
  touch-action: none;

  .chip-days {
    font-size: 0.68rem;
    font-weight: 600;
    color: var(--orange-600);
  }

  @media (min-width: 640px) {
    font-size: 0.85rem;
    padding: 10px 14px;

    .chip-days {
      font-size: 0.72rem;
    }
  }

  &.unranked-chip {
    background: white;
    border: 1.5px solid var(--line);

    .chip-days {
      color: var(--ink-soft);
    }
  }
}

.ghost-card {
  opacity: 0.4;
}

.unranked-section {
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    margin: 4px 0 0;
    font-size: 0.95rem;
    font-weight: 800;
  }

  .hint {
    margin: 0 0 4px;
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .unranked-drop {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 40px;

    @media (min-width: 640px) {
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
    }
  }
}
</style>
