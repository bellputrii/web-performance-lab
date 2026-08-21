<script setup lang="ts">
import { ref } from 'vue'

interface LearningItem {
  title: string
  description: string
}

const showNotes = ref(false)

const items: LearningItem[] = [
  {
    title: 'Image loading',
    description: 'Choose the right size and loading priority for each image.',
  },
  {
    title: 'Video loading',
    description: 'Avoid downloading media before the user is close to it.',
  },
  {
    title: 'Component loading',
    description: 'Delay non-critical JavaScript until the component is needed.',
  },
]
</script>

<template>
  <div class="learning-card">
    <p class="card-kicker">Small interactive component</p>
    <h3>What I learned</h3>

    <ul class="learning-list">
      <li
        v-for="item in items"
        :key="item.title"
      >
        <strong>{{ item.title }}</strong>
        <span>{{ item.description }}</span>
      </li>
    </ul>

    <button
      class="text-button"
      type="button"
      :aria-expanded="showNotes"
      aria-controls="learning-note"
      @click="showNotes = !showNotes"
    >
      {{ showNotes ? 'Hide my note' : 'Show my note' }}
    </button>

    <p
      v-show="showNotes"
      id="learning-note"
      class="student-note"
    >
      My main takeaway is that optimization is not about lazy-loading
      everything. Critical content should load first, while below-the-fold
      resources can wait until they are useful.
    </p>
  </div>
</template>
