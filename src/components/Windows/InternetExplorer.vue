<template>
  <div class="h-full w-full bg-[#ece9d8] flex flex-col font-tahoma text-xs text-black select-none">
    <!-- IE6 Toolbar Area -->
    <div class="p-1 border-b border-[#a0a0a0] flex flex-col gap-1">
      
      <!-- Top buttons -->
      <div class="flex items-center gap-1">
        <button @click="goBack" class="flex flex-col items-center justify-center w-12 h-11 border border-transparent hover:border-gray-400 hover:bg-[#e1dfd3] rounded-sm cursor-pointer disabled:opacity-40" :disabled="historyIndex <= 0">
          <span class="text-lg">⬅️</span>
          <span class="text-xxs">Back</span>
        </button>
        <button @click="goForward" class="flex flex-col items-center justify-center w-12 h-11 border border-transparent hover:border-gray-400 hover:bg-[#e1dfd3] rounded-sm cursor-pointer disabled:opacity-40" :disabled="historyIndex >= history.length - 1">
          <span class="text-lg">➡️</span>
          <span class="text-xxs">Forward</span>
        </button>
        <button @click="loadPage(currentUrl)" class="flex flex-col items-center justify-center w-10 h-11 border border-transparent hover:border-gray-400 hover:bg-[#e1dfd3] rounded-sm cursor-pointer">
          <span class="text-lg">🔄</span>
          <span class="text-xxs">Refresh</span>
        </button>
        <button @click="loadPage('retro-google')" class="flex flex-col items-center justify-center w-10 h-11 border border-transparent hover:border-gray-400 hover:bg-[#e1dfd3] rounded-sm cursor-pointer">
          <span class="text-lg">🏠</span>
          <span class="text-xxs">Home</span>
        </button>

        <div class="h-8 w-px bg-gray-400 mx-1"></div>

        <!-- Bookmarks dropdown -->
        <div class="relative">
          <button @click="showBookmarks = !showBookmarks" class="h-9 px-2 flex items-center gap-1 border border-transparent hover:border-gray-400 hover:bg-[#e1dfd3] rounded-sm cursor-pointer text-xxs font-semibold">
            <span>⭐</span> Favorites <span>▼</span>
          </button>
          <div v-if="showBookmarks" class="absolute left-0 mt-1 w-44 bg-white border border-gray-400 shadow-md rounded-sm z-50 py-1 text-xxs text-black">
            <button @click="loadBookmark('yash-portal')" class="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white cursor-pointer focus:outline-none">🏠 Yash's Retro Portal</button>
            <button @click="loadBookmark('retro-google')" class="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white cursor-pointer focus:outline-none">🔍 Google 2001 Mock</button>
            <button @click="loadBookmark('guestbook')" class="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white cursor-pointer focus:outline-none">✍️ Sign Guestbook</button>
          </div>
        </div>
      </div>

      <!-- Address Bar -->
      <div class="flex items-center gap-1.5 px-1 py-0.5 border border-gray-400 bg-white rounded-sm">
        <span class="text-[#808080] font-bold pl-1 select-none">Address:</span>
        <input
          v-model="addressInput"
          @keyup.enter="navigateToInput"
          class="flex-1 bg-white text-black outline-none font-sans text-xs border-0 py-0.5"
        />
        <button @click="navigateToInput" class="px-2 py-0.5 border border-[#8daeff] bg-gradient-to-b from-[#bcd2ee] to-[#7aa1e6] rounded-sm font-bold text-xxs cursor-pointer hover:shadow-sm">
          Go
        </button>
      </div>
    </div>

    <!-- Browser Display Area -->
    <div class="flex-1 bg-white overflow-y-auto border-t border-gray-300 min-h-0 relative shadow-inner">
      
      <!-- PAGE 1: YASH RETRO PORTAL (HOME) -->
      <div v-if="activePage === 'yash-portal'" class="p-6 font-mono text-[#00ff00] bg-[#111] min-h-full flex flex-col items-center">
        <!-- Construction banner -->
        <div class="flex items-center gap-2 border-2 border-yellow-500 bg-yellow-950 text-yellow-400 p-2 text-xxs font-bold mb-6 w-full max-w-lg justify-center animate-pulse">
          <span>⚠️</span>
          <span>WELCOME TO YASHWANTH'S RETRO HOME PAGE - UNDER CONSTRUCTION</span>
          <span>⚠️</span>
        </div>

        <h1 class="text-xl md:text-2xl font-bold text-center text-cyan-400 mb-2 font-serif tracking-wide italic">
          🚀 Yashwanth Ponnam's Cyber Portal 🚀
        </h1>
        <p class="text-xxs text-gray-400 text-center mb-6">Optimized for Internet Explorer 6.0 | 800x600 Resolution</p>

        <!-- Profile card -->
        <div class="border-2 border-dashed border-cyan-500 p-4 max-w-md w-full mb-6 bg-black text-[#0f0] rounded">
          <div class="flex flex-col sm:flex-row items-center gap-4">
            <img src="/img/profile-picture.png" alt="Profile" class="w-16 h-16 object-cover border-2 border-[#0f0] rounded-full" />
            <div class="text-center sm:text-left">
              <h2 class="text-xs font-bold text-yellow-400">Yashwanth Ponnam</h2>
              <p class="text-xxs text-gray-300">Data Science & AI/ML Enthusiast</p>
              <p class="text-xxs text-gray-400 mt-1">Hobbies: Hackathons, Quant Models, Gaming</p>
            </div>
          </div>
        </div>

        <!-- Visitor count -->
        <div class="border border-green-500 px-3 py-1 bg-green-950 text-green-400 font-bold font-mono text-xxs mb-6 rounded-sm">
          VISITOR NUMBER: <span class="bg-black px-1.5 py-0.5 rounded text-white tracking-widest">00042</span>
        </div>

        <!-- Links to other apps -->
        <div class="flex flex-col gap-3 w-full max-w-sm mb-6">
          <button @click="openWindow('myProjects')" class="px-4 py-2 border-2 border-cyan-500 bg-cyan-950 hover:bg-[#003333] text-cyan-300 cursor-pointer text-center text-xs font-bold transition-all shadow-md focus:outline-none">
            [📂 Click here to see My Projects]
          </button>
          <button @click="openWindow('myCV')" class="px-4 py-2 border-2 border-yellow-500 bg-yellow-950 hover:bg-[#332200] text-yellow-300 cursor-pointer text-center text-xs font-bold transition-all shadow-md focus:outline-none">
            [📄 Click here to download My CV]
          </button>
          <button @click="openWindow('contact')" class="px-4 py-2 border-2 border-pink-500 bg-pink-950 hover:bg-[#330022] text-pink-300 cursor-pointer text-center text-xs font-bold transition-all shadow-md focus:outline-none">
            [✉️ Leave a message in the Mailbox]
          </button>
        </div>

        <!-- Guestbook banner -->
        <button @click="loadPage('guestbook')" class="text-xxs text-yellow-400 underline hover:text-yellow-300 focus:outline-none cursor-pointer">
          ✍️ Don't forget to sign my Retro Guestbook! ✍️
        </button>
      </div>

      <!-- PAGE 2: RETRO GOOGLE 2001 -->
      <div v-else-if="activePage === 'retro-google'" class="p-6 bg-white font-sans min-h-full flex flex-col items-center">
        <!-- Logo -->
        <div class="text-center mb-6">
          <span class="text-3xl font-bold font-serif select-none">
            <span class="text-blue-600">Y</span>
            <span class="text-red-500">a</span>
            <span class="text-yellow-500">s</span>
            <span class="text-blue-600">h</span>
            <span class="text-green-500">G</span>
            <span class="text-red-500">o</span>
            <span class="text-blue-600">o</span>
            <span class="text-green-500">g</span>
            <span class="text-red-500">l</span>
            <span class="text-blue-600">e</span>
          </span>
          <p class="text-xxs text-gray-500 italic mt-0.5">Search the Yashwanth Universe (2001 Edition)</p>
        </div>

        <!-- Search Bar -->
        <div class="w-full max-w-md flex flex-col items-center gap-3">
          <div class="flex w-full border border-gray-400 shadow-sm focus-within:border-blue-500 rounded-sm overflow-hidden bg-white p-1">
            <input
              v-model="searchQuery"
              @keyup.enter="executeSearch"
              class="flex-1 bg-white text-black text-xs outline-none px-1 border-0"
              placeholder="Search resume, projects, or skills..."
            />
          </div>
          <div class="flex gap-2">
            <button @click="executeSearch" class="px-3 py-1 border border-gray-300 bg-[#f4f4f4] rounded hover:border-gray-400 text-xxs font-semibold cursor-pointer">
              Yash Search
            </button>
            <button @click="feelingLucky" class="px-3 py-1 border border-gray-300 bg-[#f4f4f4] rounded hover:border-gray-400 text-xxs font-semibold cursor-pointer">
              I'm Feeling Lucky
            </button>
          </div>
        </div>

        <!-- Search Results Area -->
        <div v-if="searchExecuted" class="w-full max-w-lg mt-8 text-left">
          <p class="text-xxs text-gray-500 mb-4">Results for: <strong>{{ lastQuery }}</strong></p>

          <div v-if="searchResults.length === 0" class="text-xs text-gray-600">
            Your search - <strong>{{ lastQuery }}</strong> - did not match any documents.
            <br><br>
            Suggestions:
            <ul class="list-disc list-inside pl-4 mt-1 space-y-1">
              <li>Try searching <strong>projects</strong>.</li>
              <li>Try searching <strong>resume</strong> or <strong>cv</strong>.</li>
              <li>Try searching <strong>skills</strong> or <strong>about</strong>.</li>
            </ul>
          </div>

          <div v-else class="space-y-4">
            <div v-for="result in searchResults" :key="result.title" class="border-b border-gray-100 pb-2">
              <a href="#" @click.prevent="result.action" class="text-sm font-medium text-[#1a0dab] hover:underline block leading-tight font-sans">
                {{ result.title }}
              </a>
              <span class="text-xxs text-green-700 block mt-0.5">{{ result.url }}</span>
              <p class="text-xxs text-gray-600 mt-1 leading-relaxed">{{ result.snippet }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- PAGE 3: GUESTBOOK -->
      <div v-else-if="activePage === 'guestbook'" class="p-6 bg-[#f4f3ef] font-mono min-h-full flex flex-col items-center text-gray-800">
        <h2 class="text-lg font-bold text-center text-indigo-900 border-b-2 border-indigo-200 pb-2 mb-4 w-full max-w-md">
          ✍️ Yash's Retro Guestbook ✍️
        </h2>

        <!-- Sign form -->
        <div class="border border-gray-300 bg-white p-4 max-w-md w-full mb-6 rounded shadow-sm">
          <h3 class="text-xxs font-bold text-gray-700 mb-2 uppercase">Sign the Guestbook:</h3>
          <div class="flex flex-col gap-2">
            <div class="grid grid-cols-3 items-center gap-2">
              <label class="text-xxs text-right font-bold">Your Name:</label>
              <input v-model="guestName" class="col-span-2 border border-gray-300 rounded px-1.5 py-0.5 text-xxs bg-white text-black outline-none" />
            </div>
            <div class="grid grid-cols-3 items-center gap-2">
              <label class="text-xxs text-right font-bold">Message:</label>
              <textarea v-model="guestMessage" rows="2" class="col-span-2 border border-gray-300 rounded px-1.5 py-0.5 text-xxs bg-white text-black outline-none resize-none"></textarea>
            </div>
            <div class="flex justify-end mt-2">
              <button @click="submitGuestEntry" class="px-4 py-1 border border-[#8daeff] bg-gradient-to-b from-[#bcd2ee] to-[#7aa1e6] text-white rounded text-xxs font-bold cursor-pointer hover:shadow">
                Submit Entry
              </button>
            </div>
          </div>
        </div>

        <!-- Guestbook entries -->
        <div class="w-full max-w-md space-y-3">
          <h3 class="text-xxs font-bold text-indigo-900 border-b border-indigo-200 pb-0.5 uppercase">Visitor Log:</h3>
          <div v-for="(entry, index) in guestEntries" :key="index" class="border border-gray-200 bg-white p-2.5 rounded shadow-xxs">
            <div class="flex items-center justify-between text-xxs font-bold text-indigo-700">
              <span>👤 {{ entry.name }}</span>
              <span class="text-gray-400 font-normal">{{ entry.date }}</span>
            </div>
            <p class="text-xxs text-gray-600 mt-1 leading-relaxed font-sans">{{ entry.message }}</p>
          </div>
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

// Navigation History
const activePage = ref('retro-google')
const currentUrl = ref('http://google2001.net')
const addressInput = ref('http://google2001.net')
const history = ref(['retro-google'])
const historyIndex = ref(0)
const showBookmarks = ref(false)

const loadPage = (pageName) => {
  activePage.value = pageName
  showBookmarks.value = false
  
  // Set URL based on page
  if (pageName === 'yash-portal') {
    currentUrl.value = 'http://yashwanth.net'
  } else if (pageName === 'retro-google') {
    currentUrl.value = 'http://google2001.net'
  } else if (pageName === 'guestbook') {
    currentUrl.value = 'http://yashwanth.net/guestbook'
  }
  addressInput.value = currentUrl.value

  // Push history
  if (history.value[historyIndex.value] !== pageName) {
    history.value = history.value.slice(0, historyIndex.value + 1)
    history.value.push(pageName)
    historyIndex.value = history.value.length - 1
  }
}

const goBack = () => {
  if (historyIndex.value > 0) {
    historyIndex.value--
    const prevPage = history.value[historyIndex.value]
    activePage.value = prevPage
    
    if (prevPage === 'yash-portal') currentUrl.value = 'http://yashwanth.net'
    else if (prevPage === 'retro-google') currentUrl.value = 'http://google2001.net'
    else if (prevPage === 'guestbook') currentUrl.value = 'http://yashwanth.net/guestbook'
    
    addressInput.value = currentUrl.value
  }
}

const goForward = () => {
  if (historyIndex.value < history.value.length - 1) {
    historyIndex.value++
    const nextPage = history.value[historyIndex.value]
    activePage.value = nextPage
    
    if (nextPage === 'yash-portal') currentUrl.value = 'http://yashwanth.net'
    else if (nextPage === 'retro-google') currentUrl.value = 'http://google2001.net'
    else if (nextPage === 'guestbook') currentUrl.value = 'http://yashwanth.net/guestbook'
    
    addressInput.value = currentUrl.value
  }
}

const loadBookmark = (pageName) => {
  loadPage(pageName)
}

const navigateToInput = () => {
  const url = addressInput.value.toLowerCase().trim()
  if (url.includes('google')) {
    loadPage('retro-google')
  } else if (url.includes('guestbook')) {
    loadPage('guestbook')
  } else {
    loadPage('yash-portal')
  }
}

// SEARCH ENGINE STATE
const searchQuery = ref('')
const searchExecuted = ref(false)
const lastQuery = ref('')
const searchResults = ref([])

const executeSearch = () => {
  const query = searchQuery.value.toLowerCase().trim()
  if (!query) return

  lastQuery.value = searchQuery.value
  searchExecuted.value = true
  searchResults.value = []

  if (query.includes('project')) {
    searchResults.value = [
      {
        title: "FlowSync AI — Crowd Intelligence Platform",
        url: "http://yashwanth.net/projects/flowsync",
        snippet: "Engineered real-time routing and queue monitoring platform using React, TypeScript, and FastAPI backends deployed on Google Cloud Run.",
        action: () => openWindow('myProjects')
      },
      {
        title: "FairHire AI — Ethical Machine Learning Pipeline",
        url: "http://yashwanth.net/projects/fairhire",
        snippet: "Machine learning bias mitigation pipeline using Fairlearn and SHAP explainability. Served via a FastAPI backend and Firestore DB.",
        action: () => openWindow('myProjects')
      },
      {
        title: "BTC Regime Analysis — Quant Trading Backtester",
        url: "http://yashwanth.net/projects/btc-regime",
        snippet: "Algorithmic regime-detection backtests constructed on NumPy and Pandas vectorized financial time-series signals.",
        action: () => openWindow('myProjects')
      }
    ]
  } else if (query.includes('resume') || query.includes('cv')) {
    searchResults.value = [
      {
        title: "Yashwanth Ponnam - Professional Curriculum Vitae",
        url: "http://yashwanth.net/curriculum-vitae",
        snippet: "Explore educational background in B.Tech Data Science, detailed work experience in AI development, certifications, and awards.",
        action: () => openWindow('myCV')
      }
    ]
  } else if (query.includes('skills') || query.includes('about')) {
    searchResults.value = [
      {
        title: "Yashwanth's Core Technical Skills Dashboard",
        url: "http://yashwanth.net/skills",
        snippet: "View categorized languages (Python, SQL, TS, JS), machine learning packages (Scikit-learn, Fairlearn, SHAP), and developer devops tools.",
        action: () => openWindow('services')
      }
    ]
  }
}

const feelingLucky = () => {
  // Directly open the CV
  openWindow('myCV')
}

// GUESTBOOK STATE
const guestName = ref('')
const guestMessage = ref('')
const guestEntries = ref([
  {
    name: "ClassicXP_Fan",
    date: "2026-06-28 12:45",
    message: "Wow, this looks exactly like the old IE6 browser. Major nostalgia trip! Love the guestbook."
  },
  {
    name: "AI_Explorer",
    date: "2026-06-28 14:12",
    message: "Impressive portfolio website! The project linking from your search engine is incredibly smooth."
  }
])

const submitGuestEntry = () => {
  if (!guestName.value.trim() || !guestMessage.value.trim()) return

  const now = new Date()
  const dateStr = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0') + ' ' +
    String(now.getHours()).padStart(2, '0') + ':' +
    String(now.getMinutes()).padStart(2, '0')

  guestEntries.value.unshift({
    name: guestName.value.trim(),
    date: dateStr,
    message: guestMessage.value.trim()
  })

  guestName.value = ''
  guestMessage.value = ''
}
</script>

<style scoped>
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
