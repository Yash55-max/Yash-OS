<script setup>
import { ref, reactive, watch, computed, onUnmounted } from 'vue'
import { useLocaleStore } from '@/stores/localeStore'
import { useGoBackStore } from '@/stores/goBackStore'

import projectData from '@/data/projects-data.json'
import WindowLeftMenu from '@/components/Windows/WindowLeftMenu.vue'
import FlowSyncContent from '@/components/Windows/MyProjects/FlowSyncContent.vue'
import FairHireContent from '@/components/Windows/MyProjects/FairHireContent.vue'
import PathDivergeContent from '@/components/Windows/MyProjects/PathDivergeContent.vue'
import BtcRegimeContent from '@/components/Windows/MyProjects/BtcRegimeContent.vue'
import VoteSaathiContent from '@/components/Windows/MyProjects/VoteSaathiContent.vue'
import LastSignalContent from '@/components/Windows/MyProjects/LastSignalContent.vue'
import DecidrContent from '@/components/Windows/MyProjects/DecidrContent.vue'
import MediaMuseContent from '@/components/Windows/MyProjects/MediaMuseContent.vue'
import StockBotContent from '@/components/Windows/MyProjects/StockBotContent.vue'
import PerfTrackerContent from '@/components/Windows/MyProjects/PerfTrackerContent.vue'
import EventSyncContent from '@/components/Windows/MyProjects/EventSyncContent.vue'

const props = defineProps({
  leftMenuType: String
})

// Locale management
const localeStore = useLocaleStore()
const goBackStore = useGoBackStore()

onUnmounted(() => {
  goBackStore.currentActiveProject = null
})

const categories = ref(
  projectData.categories.map((category) => ({
    ...category,
    projects: category.projects.map((project) => ({ ...project, isFocus: false, isActive: false }))
  }))
)

const state = reactive({
  selectedProject: null
})

const focusProject = (project) => {
  if (project.isFocus) {
    return
  }

  project.isFocus = !project.isFocus

  categories.value.forEach((category) => {
    category.projects.forEach((p) => {
      if (p.name !== project.name) {
        p.isFocus = false
      }
    })
  })
  state.selectedProject = project
}

const toggleProject = (project) => {
  // Before opening a project, close all others
  closeAllProjects()

  // Then open the selected project
  project.isActive = true
  state.selectedProject = project

  goBackStore.currentActiveProject = project
}

const closeAllProjects = () => {
  categories.value.forEach((category) => {
    category.projects.forEach((project) => {
      project.isActive = false
    })
  })
}

// Map of component names to component objects
const componentMap = {
  FlowSyncContent,
  FairHireContent,
  PathDivergeContent,
  BtcRegimeContent,
  VoteSaathiContent,
  LastSignalContent,
  DecidrContent,
  MediaMuseContent,
  StockBotContent,
  PerfTrackerContent,
  EventSyncContent
}

// Computed property that returns the component object based on the componentName of the selected project
const selectedComponent = computed(() => {
  if (goBackStore.currentActiveProject) {
    return componentMap[goBackStore.currentActiveProject.componentName]
  }
  return null
})

const getLocalizedCategoryName = (category) => {
  return category.name
}

// Computed property to get the title
const localizedTitle = computed(() => {
  return goBackStore.currentActiveProject?.title
})

// Computed property to get the date
const localizedDate = computed(() => {
  return goBackStore.currentActiveProject?.date
})

// Watch for changes in currentActiveProject
watch(
  () => goBackStore.currentActiveProject,
  (newProject) => {
    if (!newProject) {
      closeAllProjects()
    }
  },
  { immediate: true }
)

// Unfocus the project when the user clicks outside the project card
window.addEventListener('click', (e) => {
  if (!e.target.closest('.project-card') && state.selectedProject) {
    state.selectedProject.isFocus = false
    state.selectedProject = null
  }
})
</script>

<template>
  <div class="relative right-0 h-content-window flex">
    <WindowLeftMenu :leftMenuType="props.leftMenuType" />
    <!-- Content of project -->
    <div v-if="goBackStore.currentActiveProject" class="w-full h-full bg-white overflow-auto overflow-x-hidden pb-8 md:pb-5">
      <div class="p-4 md:p-6 flex flex-col h-full relative">
        <div class="w-full mb-4">
          <h2 class="text-lg md:text-xl font-tahoma font-bold text-blue-900 leading-tight">
            {{ goBackStore.currentActiveProject.title || goBackStore.currentActiveProject.name }}
          </h2>
          <p class="text-xs text-blue-600 font-tahoma mt-1" v-if="goBackStore.currentActiveProject.type">
            {{ goBackStore.currentActiveProject.type }}
          </p>
          <div class="flex items-center text-xs text-gray-500 gap-1 mt-2" v-if="goBackStore.currentActiveProject.date">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" class="fill-current text-gray-500">
              <path d="M9 10v2H7v-2zm4 0v2h-2v-2zm4 0v2h-2v-2zm2-7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h1V1h2v2h8V1h2v2zm0 16V8H5v11zM9 14v2H7v-2zm4 0v2h-2v-2zm4 0v2h-2v-2z" />
            </svg>
            <span>Date: {{ goBackStore.currentActiveProject.date }}</span>
          </div>
        </div>

        <hr class="border-gray-200 mb-4" />

        <div class="mb-5 flex-1">
          <h3 class="text-sm font-tahoma font-bold text-gray-800 mb-1.5">Description</h3>
          <p class="text-xs text-gray-700 leading-relaxed font-tahoma">
            {{ goBackStore.currentActiveProject.description }}
          </p>
        </div>

        <div class="mb-6" v-if="goBackStore.currentActiveProject.tech && goBackStore.currentActiveProject.tech.length">
          <h3 class="text-sm font-tahoma font-bold text-gray-800 mb-2">Technologies</h3>
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="tech in goBackStore.currentActiveProject.tech"
              :key="tech"
              class="px-2 py-0.5 bg-gray-100 text-gray-800 text-xxs font-tahoma border border-gray-300 rounded-sm"
            >
              {{ tech }}
            </span>
          </div>
        </div>

        <div class="flex flex-wrap gap-3 mt-auto pt-4 border-t border-gray-100">
          <a
            v-if="goBackStore.currentActiveProject.demo && goBackStore.currentActiveProject.demo !== '#'"
            :href="goBackStore.currentActiveProject.demo"
            target="_blank"
            rel="noopener"
            class="h-8 text-xs font-tahoma border border-twilight-blue bg-button-submit rounded-sm px-4 hover:shadow-button-submit-hover cursor-pointer active:bg-button-clicked flex items-center justify-center gap-1.5 text-black no-underline"
          >
            <img src="/img/icons/projects/tools/web.svg" alt="web" class="w-3.5 h-3.5" />
            View Live Demo
          </a>
          <a
            v-if="goBackStore.currentActiveProject.github"
            :href="goBackStore.currentActiveProject.github"
            target="_blank"
            rel="noopener"
            class="h-8 text-xs font-tahoma border border-twilight-blue bg-button-submit rounded-sm px-4 hover:shadow-button-submit-hover cursor-pointer active:bg-button-clicked flex items-center justify-center gap-1.5 text-black no-underline"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View Code on GitHub
          </a>
        </div>
      </div>
    </div>
    <!-- Content window Foreach categories and projects -->
    <div v-else class="flex flex-col w-full h-full bg-white overflow-auto pt-0.5">
      <div v-for="category in categories" :key="category.name" class="relative group mb-3">
        <h1 class="text-xs font-semibold px-3">{{ getLocalizedCategoryName(category) }}</h1>
        <div class="absolute left-[-12px] top-5 w-80 h-px bg-gradient-to-r from-blue-300 to-white"></div>

        <!-- Content for the projects -->
        <div class="flex flex-wrap gap-2 pt-2 md:pt-3 pb-3 w-full">
          <div
            v-for="project in category.projects"
            :key="project.name"
            @click="focusProject(project)"
            @dblclick="toggleProject(project)"
            class="flex items-center px-4 pb-2 gap-2.5 cursor-pointer project-card"
            :class="{ active: project.isFocus }"
          >
            <img
              :src="'/img/icons/' + project.icon"
              @error="(e) => e.target.src = '/img/icons/documents/folder-docs-icon-lg.webp'"
              alt="project"
              class="w-10 h-10"
              :style="{ opacity: project.isFocus ? 0.5 : 1 }"
            />
            <p
              class="text-xs font-tahoma font-medium"
              :style="{
                backgroundColor: project.isFocus ? '#0B61FF' : 'transparent',
                color: project.isFocus ? 'white' : 'black'
              }"
            >
              {{ project.name }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
