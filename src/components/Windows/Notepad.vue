<template>
  <div class="relative right-0 h-full flex">
    <textarea
      v-model="noteContent"
      class="w-full h-content-headless-toolbox bg-white overflow-y-scroll outline-none resize-none px-1 font-trebuchet-pixel text-md"
    ></textarea>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const noteContent = ref(`To-Do List — Yashwanth Ponnam
==============================
[ ] Deploy FlowSync AI v2.0 to Cloud Run
[ ] Add unit tests to FairHire AI pipeline
[ ] Finish Decidr ML backend
[ ] Write blog post on BTC regime detection
[ ] Apply for Data Science internships (Summer 2026)
[ ] Read: "Designing ML Systems" — Chip Huyen
[ ] Sleep at a reasonable hour

Reminder: Ship > Perfect.`)
</script>
