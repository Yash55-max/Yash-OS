<template>
  <div class="relative right-0 h-full flex overflow-hidden">
    <div
      @click="focusInput"
      ref="terminalContainer"
      class="w-full h-full pt-6 mt-0.5 bg-black overflow-y-auto outline-none resize-none px-1 font-mono text-xs hover:cursor-text relative"
    >
      <div v-for="(entry, index) in history" :key="index">
        <div class="flex items-center">
          <span class="text-white font-bold mr-1 text-xs">C:\></span>
          <span class="text-white">{{ entry.command }}</span>
        </div>
        <div class="text-green-400 font-mono text-xs leading-relaxed" v-if="entry.output" v-html="formatOutput(entry.output)"></div>
      </div>
      <div class="flex items-center w-full pb-4">
        <span class="text-white font-bold mr-1 text-xs">C:\></span>
        <input
          ref="commandInput"
          v-model="currentCommand"
          @keyup.enter="executeCommand"
          @keydown.tab.prevent="autoComplete"
          @keydown.up.prevent="getPreviousCommand"
          @keydown.down.prevent="getNextCommand"
          class="bg-black text-white outline-none font-mono text-xs w-11/12 border-0 p-0"
        />
      </div>

      <!-- Matrix Canvas Overlay -->
      <canvas v-if="showMatrix" ref="canvasRef" class="absolute inset-0 z-50 bg-black cursor-pointer" @click="stopMatrixRain" title="Press Escape or click to exit"></canvas>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connectionStore'
import terminalData from '@/data/terminal-data.json'

const history = ref([])
const commandHistory = ref([])
const currentCommand = ref('')
const commandInput = ref(null)
const terminalContainer = ref(null)

const availableCommands = [
  'help',
  'clear',
  'dir',
  'ipconfig',
  'systeminfo',
  'Get-Disk',
  'sudo',
  'rm',
  'matrix',
  'whoami',
  'projects',
  'cat bio.txt',
  'git status'
]
const historyIndex = ref(-1)
const router = useRouter()
const connectionStore = useConnectionStore()

// Matrix Rain Variables
const canvasRef = ref(null)
const showMatrix = ref(false)
let matrixInterval = null

const startMatrixRain = () => {
  showMatrix.value = true
  window.addEventListener('keydown', handleMatrixKeydown)
  nextTick(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = terminalContainer.value.clientWidth
    canvas.height = terminalContainer.value.clientHeight

    const chars = '01010101010101010101010101010101ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ'
    const alphabet = chars.split('')

    const fontSize = 14
    const columns = canvas.width / fontSize

    const rainDrops = []
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100 // staggered start
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = '#0F0'
      ctx.font = fontSize + 'px monospace'

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)]
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize)

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0
        }
        rainDrops[i]++
      }
    }

    matrixInterval = setInterval(draw, 33)
  })
}

const stopMatrixRain = () => {
  showMatrix.value = false
  window.removeEventListener('keydown', handleMatrixKeydown)
  if (matrixInterval) {
    clearInterval(matrixInterval)
    matrixInterval = null
  }
  nextTick(() => {
    focusInput()
  })
}

const handleMatrixKeydown = (e) => {
  if (e.key === 'Escape' || e.key === 'q' || e.key === 'Enter') {
    stopMatrixRain()
  }
}

onUnmounted(() => {
  window.removeEventListener('keydown', handleMatrixKeydown)
  if (matrixInterval) {
    clearInterval(matrixInterval)
  }
})

const executeCommand = async () => {
  if (currentCommand.value.trim() === '') return

  const command = currentCommand.value.trim()
  commandHistory.value.push(command)
  historyIndex.value = commandHistory.value.length
  let output = ''

  const lowerCmd = command.toLowerCase()

  // Handle commands
  if (lowerCmd === 'help') {
    output = 'Available commands:\n' + availableCommands.join('\t')
  } else if (lowerCmd === 'clear') {
    history.value = []
    currentCommand.value = ''
    await nextTick()
    scrollToBottom()
    return
  } else if (lowerCmd === 'systeminfo') {
    output = terminalData.systeminfo.result
  } else if (lowerCmd === 'get-disk') {
    output = terminalData.diskinfo.result
  } else if (lowerCmd === 'dir') {
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-GB').replace(/\//g, '-') + '  ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    output = terminalData.dir.result + `\n${dateStr}            412 bio.txt\n${dateStr}             25 distractions.log`
  } else if (lowerCmd === 'ipconfig') {
    output = terminalData.ipconfig.result
  } else if (lowerCmd === 'sudo' || lowerCmd === 'rm') {
    output = terminalData.hint.result
  } else if (lowerCmd === 'sudo rm -rf /') {
    output = terminalData.meme.result
    connectionStore.status = 'restart'
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } else if (lowerCmd === 'whoami') {
    output = `Yashwanth Ponnam\nB.Tech Data Science — KIET, Kakinada, AP\nRole    : AI/ML Developer & Data Scientist\nGitHub  : https://github.com/Yash55-max\nLinkedIn: https://linkedin.com/in/yashwanth-ponnam`
  } else if (lowerCmd === 'projects') {
    output = `My Projects\n-----------\n[Featured]\n  1. FlowSync AI       — Crowd Intelligence Platform\n  2. FairHire AI       — AI Ethics & Bias Mitigation\n  3. PathDiverge       — Monte Carlo Simulation Engine\n  4. BTC Regime Analysis — Quantitative Finance\n\n[Archive]\n  5. Vote Saathi       — Civic Tech Platform\n  6. Last Signal       — Realtime PWA\n  7. Decidr            — AI Decision Platform\n  8. Media Muse        — AI Music Recommendation\n  9. Smart StockBot    — Inventory System\n 10. Performance Tracker — Educational Analytics\n 11. EventSync        — Event Management System\n\nOpen 'My Projects' from the desktop for details.`
  } else if (lowerCmd === 'matrix') {
    startMatrixRain()
    currentCommand.value = ''
    return
  } else if (lowerCmd.startsWith('cat')) {
    const filename = command.substring(3).trim()
    if (!filename) {
      output = 'Usage: cat <filename> (e.g. cat bio.txt)'
    } else if (filename.toLowerCase() === 'bio.txt') {
      output = `YASHWANTH PONNAM\n-----------------\nB.Tech Data Science student & AI/ML Enthusiast\n\n- Focus: Machine Learning, Data Analytics, Quantitative Finance\n- Stack : Python, SQL, JS, TS, Scikit-learn, GCP, Docker, Firebase\n- Bio   : Passionate about building robust ML pipelines and serverless backends.\n\nGitHub  : https://github.com/Yash55-max\nLinkedIn: https://linkedin.com/in/yashwanth-ponnam\n\nType 'help' to see other commands.`
    } else if (filename.toLowerCase() === 'distractions.log') {
      output = 'Blocked domains:\n1. youtube.com\n2. twitter.com\n3. reddit.com'
    } else {
      output = `cat: ${filename}: No such file or directory`
    }
  } else if (lowerCmd.startsWith('git')) {
    const sub = command.substring(3).trim()
    if (!sub) {
      output = 'Usage: git <command> (e.g. git status)'
    } else if (sub.toLowerCase() === 'status') {
      output = `On branch main\nYour branch is up to date with 'origin/main'.\n\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n\tmodified:   src/components/Loading/Step2Loading.vue\n\tmodified:   src/components/Windows/Music/Player.vue\n\tmodified:   src/data/terminal-data.json\n\tmodified:   src/data/playlist-data.json\n\nno changes added to commit (use "git add" and/or "git commit -a")`
    } else {
      output = `git: '${sub}' is not a git command. See 'git --help'.`
    }
  } else {
    output = `${command}` + terminalData.error
  }

  history.value.push({ command, output })
  currentCommand.value = ''
  await nextTick()
  scrollToBottom()
}

const focusInput = () => {
  if (commandInput.value) {
    commandInput.value.focus()
  }
}

const autoComplete = () => {
  const input = currentCommand.value.trim()
  if (input === '') return

  const matches = availableCommands.filter((cmd) => cmd.startsWith(input))

  if (matches.length === 1) {
    currentCommand.value = matches[0]
  } else if (matches.length > 1) {
    const possibilities = matches.join(', ')
    history.value.push({ command: input, output: `${possibilities}` })
  }
}

const formatOutput = (output) => {
  let formattedOutput = output.replace(/\n/g, '<br>')
  formattedOutput = formattedOutput.replace(/\t/g, '&emsp;')
  formattedOutput = formattedOutput.replace(/\f/g, '&ensp;')
  return formattedOutput
}

const getPreviousCommand = () => {
  if (historyIndex.value > 0) {
    historyIndex.value--
    currentCommand.value = commandHistory.value[historyIndex.value]
  }
}

const getNextCommand = () => {
  if (historyIndex.value < commandHistory.value.length - 1) {
    historyIndex.value++
    currentCommand.value = commandHistory.value[historyIndex.value]
  } else {
    historyIndex.value = commandHistory.value.length
    currentCommand.value = ''
  }
}

const scrollToBottom = () => {
  if (terminalContainer.value) {
    terminalContainer.value.scrollTop = terminalContainer.value.scrollHeight
  }
}

onMounted(() => {
  nextTick(() => {
    focusInput()
  })
})
</script>
