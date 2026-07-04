<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'

const isVisible = ref(false)
const isDismissed = ref(false)

const DELAY_MS = 15000 // 15 seconds delay
const STORAGE_KEY = 'clippyDismissed'

let timeoutId = null
const openWindow = inject('openWindow')

const initialText = "It looks like you're browsing Yashwanth's portfolio. Would you like some help?"
const bubbleText = ref(initialText)
const currentMode = ref('menu') // 'menu' or 'text'

onMounted(() => {
  // Check if user has already dismissed the modal
  const dismissed = localStorage.getItem(STORAGE_KEY)
  if (dismissed) {
    isDismissed.value = true
    return
  }

  // Show modal after delay
  timeoutId = setTimeout(() => {
    isVisible.value = true
  }, DELAY_MS)
})

onUnmounted(() => {
  if (timeoutId) {
    clearTimeout(timeoutId)
  }
})

const closeModal = () => {
  isVisible.value = false
}

const dismissForever = () => {
  localStorage.setItem(STORAGE_KEY, 'true')
  isDismissed.value = true
  isVisible.value = false
}

const showMenu = () => {
  bubbleText.value = initialText
  currentMode.value = 'menu'
}

const showAbout = () => {
  bubbleText.value = "Yashwanth Ponnam is a B.Tech Data Science student and AI/ML enthusiast who builds full-stack platforms and quantitative trading models!"
  currentMode.value = 'text'
}

const showJoke = () => {
  const jokes = [
    "Why do programmers wear glasses? Because they don't C#!",
    "There are 10 types of people in this world: Those who understand binary, and those who don't.",
    "Why did the database administrator leave his wife? She had one-to-many relationships.",
    "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem."
  ]
  bubbleText.value = jokes[Math.floor(Math.random() * jokes.length)]
  currentMode.value = 'text'
}

const openProjects = () => {
  if (openWindow) {
    openWindow('myProjects')
  }
  isVisible.value = false
}

const runMatrix = () => {
  if (openWindow) {
    openWindow('terminal')
  }
  isVisible.value = false
}
</script>

<template>
  <Transition name="clippy">
    <div v-if="isVisible && !isDismissed" class="fixed bottom-16 right-4 z-fmax flex items-end gap-2 font-tahoma select-none">
      <!-- Speech bubble -->
      <div class="relative max-w-56">
        <!-- Bubble content -->
        <div class="relative bg-gradient-to-b from-light-yellow to-[#fffbeb] border border-black rounded-lg p-3 shadow-md">
          <!-- Close button -->
          <button class="modal-close cursor-pointer" title="Close" @click="closeModal"></button>

          <!-- Content -->
          <div class="pr-3 text-black">
            <p class="text-xs font-semibold mb-2 leading-tight">{{ bubbleText }}</p>

            <!-- Buttons Menu Mode -->
            <div v-if="currentMode === 'menu'" class="flex flex-col gap-1.5 mt-2">
              <button @click="showAbout" class="text-left bg-[#fcf9e3] hover:bg-[#fff9d3] active:bg-[#eee] border border-gray-400 rounded px-2 py-1 text-xxs text-black cursor-pointer shadow-xxs focus:outline-none">
                🧠 Tell me about Yashwanth
              </button>
              <button @click="openProjects" class="text-left bg-[#fcf9e3] hover:bg-[#fff9d3] active:bg-[#eee] border border-gray-400 rounded px-2 py-1 text-xxs text-black cursor-pointer shadow-xxs focus:outline-none">
                📁 Show featured projects
              </button>
              <button @click="showJoke" class="text-left bg-[#fcf9e3] hover:bg-[#fff9d3] active:bg-[#eee] border border-gray-400 rounded px-2 py-1 text-xxs text-black cursor-pointer shadow-xxs focus:outline-none">
                🤡 Tell me a programming joke
              </button>
              <button @click="runMatrix" class="text-left bg-[#fcf9e3] hover:bg-[#fff9d3] active:bg-[#eee] border border-gray-400 rounded px-2 py-1 text-xxs text-black cursor-pointer shadow-xxs focus:outline-none">
                📟 Run matrix code rain
              </button>
            </div>

            <!-- Back Button Text Mode -->
            <div v-else class="flex flex-col items-end mt-2">
              <button @click="showMenu" class="bg-button-submit hover:shadow-button-submit-hover active:bg-[#ddd] border border-gray-400 rounded px-2 py-0.5 text-xxs text-black cursor-pointer focus:outline-none">
                ◀ Back
              </button>
            </div>

            <!-- Don't show again -->
            <button class="text-xxs text-gray-500 hover:text-gray-700 mt-3.5 underline cursor-pointer focus:outline-none" @click="dismissForever">
              Don't show again
            </button>
          </div>
        </div>

        <!-- Bubble tail pointing right -->
        <div class="absolute bottom-5 -right-2.5 w-0 h-0 border-l-[10px] border-l-black border-t-8 border-t-transparent border-b-8 border-b-transparent"></div>
        <div class="absolute bottom-5 -right-2 w-0 h-0 border-l-[9px] border-l-light-yellow border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent"></div>
      </div>

      <!-- Clippy image -->
      <img src="/videos/clippy.gif" alt="Clippy" class="w-20 md:w-24 h-auto cursor-pointer" title="Clippy - Click to close" @click="closeModal" />
    </div>
  </Transition>
</template>

<style scoped>
.clippy-enter-active {
  animation: clippy-bounce-in 0.5s ease-out;
}

.clippy-leave-active {
  animation: clippy-fade-out 0.3s ease-in;
}

.modal-close {
  outline: none;
  position: absolute;
  right: 6px;
  top: 6px;
  width: 14px;
  height: 14px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 3px;
  background-color: transparent;
}

.modal-close::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  transform: rotate(45deg);
  height: 8px;
  width: 2px;
  background-color: rgba(170, 170, 170);
}

.modal-close:hover {
  background-color: #ffa90c;
  border-color: white;
  box-shadow: 1px 1px rgba(0, 0, 0, 0.1);
}

.modal-close:hover::before,
.modal-close:hover::after {
  background-color: white;
}

.modal-close::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  transform: rotate(-45deg);
  height: 8px;
  width: 2px;
  background-color: rgba(170, 170, 170);
}

@keyframes clippy-bounce-in {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.8);
  }

  50% {
    transform: translateY(-5px) scale(1.02);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes clippy-fade-out {
  from {
    opacity: 1;
    transform: translateY(0);
  }

  to {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
