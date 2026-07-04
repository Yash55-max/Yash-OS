<template>
  <div class="h-full w-full bg-[#f1efe3] flex font-tahoma text-xs text-black select-none relative">
    
    <!-- Left Explorer Task Bar -->
    <div class="w-48 bg-gradient-to-b from-[#7aa1e6] to-[#3b62c4] p-2 flex flex-col gap-3 flex-shrink-0 text-white font-tahoma">
      <!-- Recycle Bin Tasks Group -->
      <div class="bg-white bg-opacity-95 rounded-t-sm rounded-b-md overflow-hidden text-black shadow-sm">
        <div class="bg-gradient-to-r from-[#4b7aeb] to-[#8daeff] px-2 py-1 flex items-center justify-between text-white font-bold text-xxs border-b border-[#3b62c4]">
          <span>Recycle Bin Tasks</span>
          <span>🗑️</span>
        </div>
        <div class="p-2 flex flex-col gap-2 text-xxs font-medium text-blue-900">
          <button @click="emptyBin" class="flex items-center gap-1.5 hover:underline cursor-pointer text-left w-full focus:outline-none">
            <span>🆑</span> <span>Empty the Recycle Bin</span>
          </button>
          <button @click="restoreAll" class="flex items-center gap-1.5 hover:underline cursor-pointer text-left w-full focus:outline-none">
            <span>🔄</span> <span>Restore all items</span>
          </button>
        </div>
      </div>

      <!-- Other Places Group -->
      <div class="bg-white bg-opacity-95 rounded-t-sm rounded-b-md overflow-hidden text-black shadow-sm">
        <div class="bg-gradient-to-r from-[#4b7aeb] to-[#8daeff] px-2 py-1 flex items-center justify-between text-white font-bold text-xxs border-b border-[#3b62c4]">
          <span>Other Places</span>
          <span>📂</span>
        </div>
        <div class="p-2 flex flex-col gap-2 text-xxs font-medium text-blue-900">
          <button @click="openWindow('myComputer')" class="flex items-center gap-1.5 hover:underline cursor-pointer text-left w-full focus:outline-none">
            <span>🖥️</span> <span>My Computer</span>
          </button>
          <button @click="openWindow('myCV')" class="flex items-center gap-1.5 hover:underline cursor-pointer text-left w-full focus:outline-none">
            <span>📄</span> <span>My CV</span>
          </button>
          <button @click="openWindow('myProjects')" class="flex items-center gap-1.5 hover:underline cursor-pointer text-left w-full focus:outline-none">
            <span>📁</span> <span>My Projects</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Right File List Area -->
    <div class="flex-1 bg-white p-3 overflow-y-auto min-h-0 flex flex-col shadow-inner">
      <div v-if="files.length === 0" class="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-2">
        <span class="text-3xl">🗑️</span>
        <span class="font-bold text-xxs">The Recycle Bin is empty.</span>
      </div>
      <div v-else class="flex flex-wrap gap-4 items-start">
        <button
          v-for="file in files"
          :key="file.name"
          @click="selectedFile = file"
          @dblclick="openFile(file)"
          class="w-18 flex flex-col items-center gap-1.5 text-center cursor-pointer p-1.5 rounded-sm border border-transparent hover:bg-blue-50 hover:border-blue-200"
          :class="{ 'bg-blue-100 border-blue-300': selectedFile?.name === file.name }"
        >
          <img src="/img/icons/notepad/notepad-icon-lg.webp" alt="text file" class="w-10 h-10" />
          <span class="text-xxs font-tahoma break-all text-[#222] font-semibold leading-tight line-clamp-2">
            {{ file.name }}
          </span>
        </button>
      </div>
    </div>

    <!-- Humorous Text Viewer Modal Overlay -->
    <div v-if="activeOpenFile" class="absolute inset-0 bg-black bg-opacity-35 z-50 flex items-center justify-center p-4">
      <div class="w-80 bg-[#ece9d8] border-2 border-[#0054e6] rounded shadow-2xl flex flex-col select-none">
        <!-- Title bar -->
        <div class="h-6 bg-gradient-to-r from-[#0054e6] to-[#abd0f9] px-2 flex items-center justify-between text-white font-bold font-tahoma text-xxs">
          <span class="flex items-center gap-1">📝 {{ activeOpenFile.name }} - Notepad</span>
          <button @click="activeOpenFile = null" class="w-4 h-4 bg-red-600 border border-white flex items-center justify-center text-white hover:bg-red-500 rounded-sm cursor-pointer font-bold font-mono text-xxxs focus:outline-none">
            X
          </button>
        </div>
        <!-- Notepad content -->
        <div class="bg-white border-b border-gray-300 p-3 h-48 overflow-y-auto font-mono text-xxs text-black selection:bg-blue-500 selection:text-white" style="white-space: pre-wrap;">{{ activeOpenFile.content }}</div>
        <!-- Notepad buttons -->
        <div class="h-9 bg-[#ece9d8] flex justify-end items-center gap-2 pr-2">
          <button @click="restoreFile(activeOpenFile)" class="w-20 h-5.5 border border-twilight-blue bg-[#f0f0f0] rounded-sm hover:shadow-button-submit-hover active:bg-[#dcdcdc] text-xxs font-tahoma cursor-pointer">
            Restore File
          </button>
          <button @click="activeOpenFile = null" class="w-16 h-5.5 border border-twilight-blue bg-[#f0f0f0] rounded-sm hover:shadow-button-submit-hover active:bg-[#dcdcdc] text-xxs font-tahoma cursor-pointer">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const openWindowInject = inject('openWindow')
const openWindow = (windowId) => {
  if (openWindowInject) {
    openWindowInject(windowId)
  }
}

const initialFiles = [
  {
    name: 'overthinking.txt',
    content: `WARNING: COGNITIVE OVERFLOW DETECTED

Timestamp: 2026-06-28
Type: Self-Reference Loop
Status: Dumped to free up memory

Details:
Found 10,000+ parallel threads wondering if the color of the Start Button was green enough or if the visitor count will reach 100.

Resolution:
Dumped to Recycle Bin. Focus redirecting back to writing clean, vectorized NumPy routines.

Cognitive RAM freed: 8.4 GB.`
  },
  {
    name: 'bugs.log',
    content: `FATAL ERROR: Infinite Loop in coffee_intake.py
Line 42: while energy < required: drink_coffee()

Traceback:
- Cup 1 consumed (Energy: 10%)
- Cup 2 consumed (Energy: 20%)
- Cup 3 consumed (Energy: 40%)
- Cup 4 consumed (Energy: 50%)
- ...
- Cup 18 consumed (Energy: 60%)
- Warning: Heartbeat frequency exceeds cpu_clock (4.20 GHz)

Exception: JitteryHandsException: Unable to type code.
Dumped thread stack. System restarted in calm, low-caffeine mode.`
  },
  {
    name: 'rejected_ideas.txt',
    content: `REJECTED PROJECT IDEAS — v1.0
==============================
Date: 2025-12-01
Status: Permanently shelved

1. "AutoGPT but worse" — Scrapped after realizing it would just browse
   Reddit and report back nothing useful.

2. "AI that writes my CV" — Rejected. The AI kept listing 'breathing'
   as a core competency.

3. "Blockchain-based attendance system" — Deprecated.
   Nobody asked. Ever.

4. "Sentiment analysis of my own code comments" — Result was
   consistently: FRUSTRATED.

Final decision: Stick to projects that actually ship.`
  },
  {
    name: 'distractions.log',
    content: `BLOCKED DOMAINS REGISTRY
=========================
1. youtube.com (Blocked during build hours)
2. twitter.com (Blocked during deep work)
3. reddit.com/r/dataisbeautiful (Blocked to prevent infinite browsing)

Status: Active. Redirecting queries to localhost:5173.`
  }
]

const files = ref([...initialFiles])
const selectedFile = ref(null)
const activeOpenFile = ref(null)

const openFile = (file) => {
  activeOpenFile.value = file
}

const restoreFile = (file) => {
  files.value = files.value.filter(f => f.name !== file.name)
  activeOpenFile.value = null
  selectedFile.value = null
}

const emptyBin = () => {
  files.value = []
  selectedFile.value = null
  activeOpenFile.value = null
}

const restoreAll = () => {
  files.value = []
  selectedFile.value = null
  activeOpenFile.value = null
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
