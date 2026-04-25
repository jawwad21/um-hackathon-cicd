<script setup>
import { ref, onMounted } from 'vue'
import { 
  LucideActivity, 
  LucideBrainCircuit, 
  LucideSearch, 
  LucideListOrdered, 
  LucideCheckCircle2, 
  LucideLoader2,
  LucideTerminal,
  LucideHelpCircle,
  LucideSend,
  LucideFileJson,
  LucideChevronRight
} from 'lucide-vue-next'

// --- State Management (Milestone 2) ---
const currentStep = ref(1) // 1: Intent, 2: Research, 3: Sequencing
const isClarifying = ref(false)
const clarificationText = ref('')

const logs = ref([
  { time: '17:45:01', msg: 'Main System: Hand-off from Input Processing Layer successful.', type: 'sys' },
  { time: '17:45:04', msg: 'GLM Orchestrator: Initializing reasoning loop...', type: 'sys' }
])

const generatedJson = ref({
  course_id: "UM-HACK-2026",
  status: "IN_PROGRESS",
  last_agent: "Intent",
  metadata: {
    level: "Undergraduate",
    credits: 3
  },
  curriculum_map: []
})

const agents = [
  { id: 1, name: 'Intent Agent', icon: LucideBrainCircuit },
  { id: 2, name: 'Research Agent', icon: LucideSearch },
  { id: 3, name: 'Sequencing Agent', icon: LucideListOrdered }
]

// --- Orchestrator Simulation Logic ---
onMounted(() => {
  setTimeout(() => {
    logs.value.push({ time: '17:45:15', msg: 'Intent Agent: Identifying core learning outcomes from messy notes.', type: 'agent' })
    
    // Trigger Clarification Modal (Task 2.2) after a brief delay
    setTimeout(() => {
      logs.value.push({ time: '17:45:30', msg: 'AMBIGUITY DETECTED: Assessment logic for Week 12 is missing.', type: 'error' })
      isClarifying.value = true
    }, 2000)
  }, 1000)
})

const handleClarification = () => {
  if (!clarificationText.value) return
  
  // Update Terminal Log
  logs.value.push({ time: '17:46:10', msg: `User Feedback: "${clarificationText.value}"`, type: 'user' })
  logs.value.push({ time: '17:46:12', msg: 'State updated. Resuming transition to Research Agent.', type: 'sys' })

  // Task 2.3: Update JSON Output Layer in Real-time
  generatedJson.value.status = "TRANSITIONING"
  generatedJson.value.last_agent = "Research"
  generatedJson.value.curriculum_map.push({
    week: 1,
    focus: "Foundational Theory",
    resolution: clarificationText.value
  })

  // UI Transitions
  isClarifying.value = false
  currentStep.value = 2
  
  // Simulate next agent starting
  setTimeout(() => {
    logs.value.push({ time: '17:46:25', msg: 'Research Agent: Scanning Google Scholar for domain-specific updates.', type: 'agent' })
    generatedJson.value.status = "RESEARCHING"
  }, 1500)
}
</script>

<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-12">
    
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <div class="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
          <span class="text-[10px] font-black uppercase tracking-[0.3em] text-brand-emerald">Orchestrator Level</span>
        </div>
        <h1 class="text-4xl font-black tracking-tight">System <span class="text-brand-emerald text-glow italic">Dashboard</span></h1>
        <p class="text-gray-400 max-w-xl mt-2">Visualizing the multi-step agent workflow and real-time state transitions.</p>
      </div>
      
      <div class="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-2 rounded-2xl">
        <div class="px-4 py-2 bg-brand-emerald/10 border border-brand-emerald/20 rounded-xl text-brand-emerald text-xs font-bold flex items-center gap-2">
          <LucideActivity :size="14" class="animate-pulse" /> Live Pipeline
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div 
        v-for="agent in agents" 
        :key="agent.id"
        :class="[
          'glass-card p-6 border transition-all duration-700 relative overflow-hidden',
          currentStep === agent.id ? 'border-brand-emerald bg-brand-emerald/[0.05] scale-[1.02]' : 'opacity-40 grayscale border-white/5'
        ]"
      >
        <div class="flex justify-between items-start mb-6">
          <div :class="['p-3 rounded-2xl', currentStep >= agent.id ? 'bg-brand-emerald text-brand-navy shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'bg-white/5 text-gray-500']">
            <component :is="agent.icon" :size="24" />
          </div>
          <div v-if="currentStep === agent.id" class="text-[10px] font-black bg-brand-emerald/20 text-brand-emerald px-2 py-1 rounded uppercase animate-pulse">
            Active
          </div>
          <LucideCheckCircle2 v-else-if="currentStep > agent.id" class="text-brand-emerald" :size="20" />
        </div>
        
        <h3 class="font-bold text-lg mb-1">{{ agent.name }}</h3>
        <p class="text-[10px] text-gray-500 tracking-[0.1em] uppercase font-black">
          {{ currentStep === agent.id ? 'Executing State...' : (currentStep > agent.id ? 'Hand-off Complete' : 'Waiting in Queue') }}
        </p>
      </div>
    </div>

    <div class="grid lg:grid-cols-5 gap-8">
      
      <div class="lg:col-span-3 glass-card p-0 overflow-hidden border-white/10 flex flex-col h-[450px]">
        <div class="bg-white/[0.03] px-6 py-4 border-b border-white/5 flex justify-between items-center">
          <div class="flex items-center gap-2">
            <LucideTerminal :size="14" class="text-brand-emerald" />
            <span class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Reasoning_Terminal_v1.0</span>
          </div>
          <div class="flex gap-1.5">
            <div class="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
          </div>
        </div>
        
        <div class="p-6 font-mono text-xs md:text-sm space-y-3 overflow-y-auto flex-1 scroll-smooth">
          <div v-for="(log, i) in logs" :key="i" class="flex gap-4 animate-in slide-in-from-left-2 duration-300">
            <span class="text-gray-600 shrink-0 select-none">{{ log.time }}</span>
            <span :class="[
              log.type === 'sys' ? 'text-blue-400' : 
              log.type === 'error' ? 'text-red-400 font-bold' : 
              log.type === 'user' ? 'text-yellow-400 italic' : 'text-brand-emerald'
            ]">
              <span class="opacity-50 mr-2">{{ log.type === 'sys' ? '>>' : log.type === 'error' ? '!!' : log.type === 'user' ? '??' : '=>' }}</span>
              {{ log.msg }}
            </span>
          </div>
          <div v-if="!isClarifying" class="flex gap-4 items-center animate-pulse">
            <span class="text-gray-600 shrink-0">{{ new Date().toLocaleTimeString() }}</span>
            <span class="text-brand-emerald flex items-center gap-2">
              <LucideLoader2 :size="12" class="animate-spin" /> Orchestrator thinking...
            </span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-2 glass-card p-0 overflow-hidden border-brand-emerald/10 flex flex-col h-[450px]">
        <div class="bg-brand-emerald/[0.03] px-6 py-4 border-b border-brand-emerald/10 flex justify-between items-center">
          <div class="flex items-center gap-2">
            <LucideFileJson :size="14" class="text-brand-emerald" />
            <span class="text-[10px] font-black uppercase tracking-[0.2em] text-brand-emerald">Output Layer: payload.json</span>
          </div>
          <span class="text-[9px] bg-brand-emerald/20 text-brand-emerald px-2 py-0.5 rounded font-black">VALID SCHEMA</span>
        </div>
        
        <div class="p-6 bg-black/40 font-mono text-[11px] overflow-y-auto flex-1">
          <pre class="text-brand-emerald/70 leading-relaxed"><code>{{ JSON.stringify(generatedJson, null, 2) }}</code></pre>
        </div>
      </div>
    </div>

    <div v-if="isClarifying" class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-navy/95 backdrop-blur-md animate-in fade-in duration-500">
      <div class="glass-card w-full max-w-lg p-10 border-brand-emerald/40 shadow-[0_0_100px_rgba(16,185,129,0.15)] relative">
        <div class="absolute -top-6 left-10 w-12 h-12 bg-brand-emerald rounded-2xl flex items-center justify-center text-brand-navy shadow-xl rotate-6">
          <LucideHelpCircle :size="28" />
        </div>

        <div class="mb-8 mt-4">
          <h2 class="text-3xl font-black tracking-tight mb-2">Intent Ambiguity</h2>
          <p class="text-gray-400 text-sm">The Intent Agent requires human-in-the-loop validation.</p>
        </div>

        <div class="bg-brand-emerald/5 border-l-4 border-brand-emerald rounded-r-2xl p-6 mb-8 italic">
          <p class="text-sm text-brand-emerald leading-relaxed">
            "You mentioned 'Weekly Quizzes,' but the total assessment percentage only equals 85%. Should the remaining 15% be allocated to a Final Project or Lab Exercises?"
          </p>
        </div>

        <textarea 
          v-model="clarificationText"
          placeholder="Type your strategic instruction..."
          class="w-full h-32 bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-white placeholder:text-gray-700 focus:border-brand-emerald outline-none transition-all resize-none mb-8"
        ></textarea>

        <div class="flex flex-col gap-3">
          <button 
            @click="handleClarification"
            class="w-full bg-brand-emerald text-brand-navy py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:-translate-y-1 transition-all"
          >
            Resume Orchestrator <LucideSend :size="20" />
          </button>
          <button @click="isClarifying = false" class="text-gray-600 text-xs font-bold hover:text-white transition-colors py-2">
            IGNORE AND PROCEED (NOT RECOMMENDED)
          </button>
        </div>
      </div>
    </div>
  </div>
</template>