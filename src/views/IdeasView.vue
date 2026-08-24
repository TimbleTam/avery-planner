<script setup>
import {computed, ref} from "vue";
import {DAYS, useDateIdeas} from "../composables/useDateIdeas";

const {ideas, addIdea, removeIdea, daysLabel} = useDateIdeas();

const name = ref("");
const selectedDays = ref([]);

const sortedIdeas = computed(() =>
    [...ideas.value].sort((a, b) => Number(a.isPreset) - Number(b.isPreset)),
);

function toggleDay(day) {
  const idx = selectedDays.value.indexOf(day);
  if (idx === -1) selectedDays.value.push(day);
  else selectedDays.value.splice(idx, 1);
}

function setQuickDays(preset) {
  if (preset === "weekday") selectedDays.value = DAYS.slice(0, 5);
  else if (preset === "weekend") selectedDays.value = DAYS.slice(5);
  else selectedDays.value = [...DAYS];
}

const canSubmit = computed(
    () => name.value.trim().length > 0 && selectedDays.value.length > 0,
);

function submit() {
  if (!canSubmit.value) return;
  addIdea({name: name.value, days: selectedDays.value});
  name.value = "";
  selectedDays.value = [];
}

function handleRemove(idea) {
  const label = idea.isPreset ? "this suggested idea" : idea.name;
  if (confirm(`Remove ${label}?`)) removeIdea(idea.id);
}
</script>

<template>
  <div class="ideas">
    <form class="card form" @submit.prevent="submit">
      <h2>Add an idea</h2>

      <label class="field">
        <input
            v-model="name"
            type="text"
            placeholder="e.g. Rooftop cocktails"
            maxlength="60"
        />
      </label>

      <div class="field">
        <span>Days it can work on</span>
        <div class="quick-days">
          <button type="button" @click="setQuickDays('weekday')">
            Weekdays
          </button>
          <button type="button" @click="setQuickDays('weekend')">
            Weekend
          </button>
          <button type="button" @click="setQuickDays('any')">Any day</button>
        </div>
        <div class="day-chips">
          <button
              v-for="day in DAYS"
              :key="day"
              type="button"
              class="chip"
              :class="{ selected: selectedDays.includes(day) }"
              @click="toggleDay(day)"
          >
            {{ day }}
          </button>
        </div>
      </div>

      <button class="submit" type="submit" :disabled="!canSubmit">
        Add idea 🐛
      </button>
    </form>

    <section class="list">
      <h2>Date ideas</h2>
      <p v-if="sortedIdeas.length === 0" class="empty">
        No ideas yet — add the first one above!
      </p>

      <div v-for="idea in sortedIdeas" :key="idea.id" class="card idea-card">
        <div class="idea-main">
          <p class="idea-name">
            {{ idea.name }}
            <span v-if="idea.isPreset" class="badge">Liam's Idea</span>
          </p>
          <p class="idea-days">📅 {{ daysLabel(idea.days) }}</p>
        </div>
        <button
            class="remove"
            type="button"
            aria-label="Remove idea"
            @click="handleRemove(idea)"
        >
          ✕
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.ideas {
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (min-width: 900px) {
    display: grid;
    grid-template-columns: minmax(300px, 380px) 1fr;
    align-items: start;
    gap: 24px;
  }
}

.card {
  background: white;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 16px;
}

h2 {
  margin: 0 0 12px;
  font-size: 1rem;
  font-weight: 800;
  color: var(--ink);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink-soft);

  input {
    border: 1.5px solid var(--line);
    border-radius: 12px;
    padding: 12px 14px;
    font-size: 1rem;
    color: var(--ink);
    background: var(--orange-50);

    &:focus {
      outline: none;
      border-color: var(--orange-500);
    }
  }
}

.quick-days {
  display: flex;
  gap: 8px;

  button {
    flex: 1;
    border: 1.5px solid var(--line);
    background: white;
    border-radius: 10px;
    padding: 8px 4px;
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--orange-600);
  }
}

.day-chips {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;

  .chip {
    border: 1.5px solid var(--line);
    background: white;
    border-radius: 10px;
    padding: 10px 0;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--ink-soft);

    &.selected {
      background: var(--orange-500);
      border-color: var(--orange-500);
      color: white;
    }
  }
}

.submit {
  border: none;
  border-radius: 12px;
  padding: 14px;
  background: var(--orange-600);
  color: white;
  font-size: 1rem;
  font-weight: 800;

  &:disabled {
    background: var(--orange-200);
  }
}

.list {
  display: flex;
  flex-direction: column;
  gap: 10px;

  .empty {
    color: var(--ink-soft);
    font-size: 0.9rem;
  }

  @media (min-width: 560px) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    align-items: start;
    gap: 12px;

    h2,
    .empty {
      grid-column: 1 / -1;
    }
  }
}

.idea-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;

  .idea-name {
    margin: 0;
    font-weight: 800;
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;

    .badge {
      font-size: 0.6rem;
      font-weight: 700;
      color: var(--orange-600);
      background: var(--orange-100);
      padding: 2px 6px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
  }

  .remove {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: none;
    background: var(--orange-100);
    color: var(--orange-600);
    font-weight: 800;
    font-size: 0.9rem;

    &:hover {
      background: var(--orange-200);
      color: var(--ink);
    }
  }
}

.remove {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: var(--orange-50);
  color: var(--orange-600);
  font-weight: 800;
  font-size: 0.9rem;

  &:hover {
    background: var(--orange-200);
    color: var(--ink);
  }
}
</style>
