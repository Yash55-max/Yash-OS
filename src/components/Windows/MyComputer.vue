<template>
  <div class="h-full w-full bg-[#ece9d8] p-2 flex flex-col font-tahoma text-xs text-black select-none">
    <!-- Tabs Header -->
    <div class="flex border-b border-[#90a8bd] pl-2 gap-0.5">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        class="px-3 py-1.5 border border-b-0 rounded-t-sm focus:outline-none transition-colors text-xxs font-semibold"
        :class="activeTab === tab
          ? 'bg-white border-[#90a8bd] -mb-px z-10 text-black'
          : 'bg-[#e1dfd3] border-[#a0a0a0] hover:bg-[#f1efe3] text-gray-600'"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Tab Content Container -->
    <div class="flex-1 bg-white border border-[#90a8bd] border-t-0 p-4 overflow-y-auto min-h-0 flex flex-col shadow-inner">
      
      <!-- GENERAL TAB -->
      <div v-if="activeTab === 'General'" class="flex flex-col md:flex-row gap-4 h-full">
        <!-- Windows XP Logo Area -->
        <div class="w-full md:w-1/3 flex flex-col items-center justify-start pt-4 border-r border-[#d8d4c0] border-dashed pr-2">
          <img src="/img/windows-xp-badges.webp" alt="Windows XP Logo" class="w-28 h-auto shadow-sm mb-4" />
          <div class="text-center font-bold text-[#0A246A] text-xxs">
            Professional Edition
          </div>
        </div>

        <!-- System Details Area -->
        <div class="flex-1 flex flex-col gap-4 text-gray-800">
          <div>
            <h3 class="font-bold border-b border-gray-200 pb-0.5 text-blue-900 text-xxs uppercase tracking-wider">System:</h3>
            <p class="mt-1 pl-2">Yash-OS Professional</p>
            <p class="pl-2">{{ osVersion }}</p>
            <p class="pl-2">Service Pack AI (Llama & Gemini API Integration)</p>
          </div>

          <div>
            <h3 class="font-bold border-b border-gray-200 pb-0.5 text-blue-900 text-xxs uppercase tracking-wider">Registered to:</h3>
            <p class="mt-1 pl-2 font-bold">Yashwanth Ponnam</p>
            <p class="pl-2">B.Tech Data Science Student</p>
            <p class="pl-2">AI/ML Developer & Portfolio Owner</p>
          </div>

          <div>
            <h3 class="font-bold border-b border-gray-200 pb-0.5 text-blue-900 text-xxs uppercase tracking-wider">Computer:</h3>
            <p class="mt-1 pl-2 font-bold text-blue-800">Yashwanth Ponnam AI Core v1.0</p>
            <p class="pl-2">4.20 GHz, 16.0 GB of RAM</p>
            <p class="pl-2 text-xxs text-gray-500 font-mono">Python / PyTorch / Docker / Vue 3 Powered</p>
          </div>
        </div>
      </div>

      <!-- SPECS TAB -->
      <div v-else-if="activeTab === 'Specs'" class="flex flex-col gap-3">
        <h2 class="text-sm font-bold text-blue-900 border-b border-gray-200 pb-1 mb-2">Developer Specifications</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="border border-gray-200 p-2.5 rounded bg-gray-50">
            <h3 class="font-bold text-gray-700 mb-1.5 flex items-center gap-1">
              <span>💻</span> Languages & Systems
            </h3>
            <ul class="list-disc list-inside space-y-1 text-[#333]">
              <li>Python, SQL, JavaScript, TypeScript, Bash, R</li>
              <li>Linux Command Line Interface</li>
              <li>Git / GitHub version control workflows</li>
            </ul>
          </div>

          <div class="border border-gray-200 p-2.5 rounded bg-gray-50">
            <h3 class="font-bold text-gray-700 mb-1.5 flex items-center gap-1">
              <span>🧠</span> AI / Machine Learning
            </h3>
            <ul class="list-disc list-inside space-y-1 text-[#333]">
              <li>Scikit-learn modeling & validation</li>
              <li>Fairlearn bias mitigation</li>
              <li>SHAP model explainability attributions</li>
              <li>NumPy & Pandas matrix dataframes</li>
            </ul>
          </div>

          <div class="border border-gray-200 p-2.5 rounded bg-gray-50">
            <h3 class="font-bold text-gray-700 mb-1.5 flex items-center gap-1">
              <span>⚡</span> Backend & REST APIs
            </h3>
            <ul class="list-disc list-inside space-y-1 text-[#333]">
              <li>FastAPI framework API serving</li>
              <li>Flask backend scripting</li>
              <li>RESTful API design and Pydantic validation</li>
            </ul>
          </div>

          <div class="border border-gray-200 p-2.5 rounded bg-gray-50">
            <h3 class="font-bold text-gray-700 mb-1.5 flex items-center gap-1">
              <span>☁️</span> DevOps & Databases
            </h3>
            <ul class="list-disc list-inside space-y-1 text-[#333]">
              <li>Docker containers & Compose</li>
              <li>Google Cloud Platform (Cloud Run, GCS)</li>
              <li>Firebase & Firestore Databases</li>
              <li>BigQuery, PostgreSQL, MongoDB</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- DEVICE MANAGER TAB -->
      <div v-else-if="activeTab === 'Device Manager'" class="flex flex-col h-full">
        <div class="text-xxs text-gray-600 mb-2 border-b pb-1">
          Click on devices to expand or collapse details.
        </div>
        <div class="flex-1 overflow-y-auto border border-gray-300 p-2 font-mono text-xxs bg-white text-[#222]">
          <div class="flex items-center gap-1 mb-2 font-bold">
            <span>🖥️</span> <span>YASHWANTH-PC-DEVICE-MANAGER</span>
          </div>

          <!-- Tree View -->
          <div class="pl-4 space-y-2">
            <!-- Processors -->
            <div>
              <div @click="toggleDevice('cpu')" class="cursor-pointer flex items-center gap-1 hover:text-blue-600 select-none">
                <span>{{ expandedDevices.cpu ? '➖' : '➕' }}</span>
                <span>🧠</span>
                <span class="font-bold">Processors</span>
              </div>
              <div v-if="expandedDevices.cpu" class="pl-6 pt-1 text-gray-600 space-y-1">
                <div>↳ Yashwanth Ponnam AI Core v1.0 @ 4.20GHz</div>
                <div>↳ Python Compiler Optimization Module</div>
                <div>↳ Scikit-learn Parallel Executer</div>
              </div>
            </div>

            <!-- Databases -->
            <div>
              <div @click="toggleDevice('db')" class="cursor-pointer flex items-center gap-1 hover:text-blue-600 select-none">
                <span>{{ expandedDevices.db ? '➖' : '➕' }}</span>
                <span>🗄️</span>
                <span class="font-bold">Disk drives (Databases)</span>
              </div>
              <div v-if="expandedDevices.db" class="pl-6 pt-1 text-gray-600 space-y-1">
                <div>↳ BigQuery High-Volume Storage Engine</div>
                <div>↳ Firestore Real-time Synced Database</div>
                <div>↳ PostgreSQL Relational SQL Controller</div>
                <div>↳ MongoDB Document Storage Adapter</div>
              </div>
            </div>

            <!-- Network Adapters -->
            <div>
              <div @click="toggleDevice('network')" class="cursor-pointer flex items-center gap-1 hover:text-blue-600 select-none">
                <span>{{ expandedDevices.network ? '➖' : '➕' }}</span>
                <span>🔌</span>
                <span class="font-bold">Network adapters (Cloud & APIs)</span>
              </div>
              <div v-if="expandedDevices.network" class="pl-6 pt-1 text-gray-600 space-y-1">
                <div>↳ Google Cloud Run API Handler</div>
                <div>↳ Firebase Serverless Hosting & Auth Portal</div>
                <div>↳ RESTful API Endpoints Interface (FastAPI)</div>
              </div>
            </div>

            <!-- Keyboards & Mice -->
            <div>
              <div @click="toggleDevice('input')" class="cursor-pointer flex items-center gap-1 hover:text-blue-600 select-none">
                <span>{{ expandedDevices.input ? '➖' : '➕' }}</span>
                <span>⌨️</span>
                <span class="font-bold">Keyboards & mice (IDE & Tools)</span>
              </div>
              <div v-if="expandedDevices.input" class="pl-6 pt-1 text-gray-600 space-y-1">
                <div>↳ Visual Studio Code Developer Suite</div>
                <div>↳ Claude Code Agent Execution Interface</div>
                <div>↳ Git Version Control Logger</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- OK / Cancel / Apply Buttons -->
    <div class="h-11 flex justify-end items-center gap-2 pr-1">
      <button @click="closeWindow" class="w-16 h-5.5 border border-twilight-blue bg-button-submit rounded-sm hover:shadow-button-submit-hover active:bg-button-clicked text-xxs font-tahoma cursor-pointer">
        OK
      </button>
      <button @click="closeWindow" class="w-16 h-5.5 border border-twilight-blue bg-button-submit rounded-sm hover:shadow-button-submit-hover active:bg-button-clicked text-xxs font-tahoma cursor-pointer">
        Cancel
      </button>
      <button class="w-16 h-5.5 border border-gray-400 bg-[#e1dfd3] rounded-sm text-xxs text-gray-400 cursor-not-allowed" disabled>
        Apply
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, inject, computed } from 'vue'

const tabs = ['General', 'Specs', 'Device Manager']
const activeTab = ref('General')

const osVersion = computed(() => {
  const d = new Date()
  return `Version ${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`
})

const expandedDevices = reactive({
  cpu: true,
  db: false,
  network: false,
  input: false
})

const toggleDevice = (device) => {
  expandedDevices[device] = !expandedDevices[device]
}

const minimizeWindow = inject('minimizeWindow')
const closeWindowFromInject = inject('closeWindow')

const closeWindow = () => {
  if (closeWindowFromInject) {
    closeWindowFromInject('myComputer')
  }
}
</script>

<style scoped>
/* Specific border styles and retro tweaks */
.bg-button-submit {
  background-image: linear-gradient(to bottom, #ffffff 0%, #f0f0f0 100%);
}
.bg-button-submit:hover {
  background-image: linear-gradient(to bottom, #ffffff 0%, #e5e5e5 100%);
}
.bg-button-clicked {
  background-image: linear-gradient(to bottom, #e2e2e2 0%, #dcdcdc 100%);
}
</style>
