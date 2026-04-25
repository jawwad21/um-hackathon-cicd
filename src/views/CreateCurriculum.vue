<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { 
  LucideUpload, 
  LucideSparkles, 
  LucideInfo, 
  LucideFileCheck,
  LucideX,
  LucideSettings2,
  LucideLayers
} from 'lucide-vue-next'

const router = useRouter()

// 1. Input Processing State (Task 1.1)
const inputText = ref('')
const fileInput = ref(null)
const selectedFile = ref(null)
const isProcessing = ref(false)

// 2. Academic Constraints State (Task 1.3)
const constraints = ref({
  level: 'Undergraduate (Year 2)',
  credits: 3,
  duration: 12,
  difficulty: 'Intermediate'
})

const levels = [
  'Foundation', 
  'Undergraduate (Year 1)', 
  'Undergraduate (Year 2)', 
  'Undergraduate (Year 3)', 
  'Postgraduate'
]

// Logic Functions
const triggerFileUpload = () => {
  fileInput.value.click()
}

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) selectedFile.value = file
}

const removeFile = (e) => {
  e.stopPropagation()
  selectedFile.value = null
  if (fileInput.value) fileInput.value.value = ''
}

const handleGenerate = () => {
  if (!inputText.value && !selectedFile.value) return
  isProcessing.value = true
  
  // Transition to GLM Orchestrator Reasoning (Task 1.2)
  setTimeout(() => {
    router.push('/app/processing')
  }, 800)
}
</script>

<template>
  <div class="max-w-5xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-700">
    
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 bg-brand-emerald/20 rounded-2xl flex items-center justify-center text-brand-emerald shadow-[0_0_20px_rgba(16,185,129,0.2)]">
        <span class="text-xl font-black">01</span>
      </div>
      <div>
        <h1 class="text-3xl font-black tracking-tight">Input Processing</h1>
        <p class="text-gray-400 text-lg">Define constraints and provide data for the GLM Orchestrator.</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-2 space-y-8">
        <div class="glass-card p-8">
          <label class="block text-sm font-black uppercase tracking-widest text-gray-500 mb-4">
            Raw Curriculum Data
          </label>
          <textarea 
            v-model="inputText"
            placeholder="Paste module learning outcomes, messy lecture notes, or a rough topic list..."
            class="w-full h-80 bg-white/[0.02] border border-white/10 rounded-2xl p-6 text-white placeholder:text-gray-600 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all resize-none shadow-inner"
          ></textarea>
        </div>

        <div 
          @click="triggerFileUpload"
          class="glass-card p-8 border-dashed border-white/10 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-brand-emerald/50 transition-all relative overflow-hidden"
        >
          <input type="file" ref="fileInput" @change="handleFileChange" class="hidden" accept=".pdf,.doc,.docx" />

          <div v-if="!selectedFile" class="flex flex-col items-center">
            <div class="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-emerald/10 transition-colors">
              <LucideUpload class="text-gray-400 group-hover:text-brand-emerald" :size="32" />
            </div>
            <h3 class="font-bold mb-1">Document Extractor</h3>
            <p class="text-xs text-gray-500">Upload existing Syllabus or Reference PDF</p>
          </div>

          <div v-else class="flex flex-col items-center animate-in zoom-in duration-300">
            <div class="w-16 h-16 bg-brand-emerald/20 rounded-full flex items-center justify-center mb-4">
              <LucideFileCheck class="text-brand-emerald" :size="32" />
            </div>
            <h3 class="font-bold text-brand-emerald mb-1">{{ selectedFile.name }}</h3>
            <button @click="removeFile" class="mt-2 text-xs text-red-400 flex items-center gap-1 hover:underline">
              <LucideX :size="12" /> Remove
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-8">
        <div class="glass-card p-8 border-brand-emerald/20 bg-brand-emerald/[0.02]">
          <div class="flex items-center gap-3 mb-8">
            <LucideSettings2 class="text-brand-emerald" :size="20" />
            <h3 class="text-lg font-black tracking-tight uppercase">Constraints</h3>
          </div>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Academic Level</label>
              <select v-model="constraints.level" class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brand-emerald transition-colors">
                <option v-for="l in levels" :key="l" :value="l">{{ l }}</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Credits</label>
                <input type="number" v-model="constraints.credits" class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brand-emerald" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Weeks</label>
                <input type="number" v-model="constraints.duration" class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brand-emerald" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Complexity</label>
              <select v-model="constraints.difficulty" class="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-brand-emerald">
                <option>Introductory</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>
        </div>

        <div class="glass-card p-6 bg-brand-emerald/[0.03] border-brand-emerald/10">
          <div class="flex gap-4">
            <LucideInfo class="text-brand-emerald shrink-0" :size="20" />
            <p class="text-xs text-gray-400 leading-relaxed">
              The <span class="text-brand-emerald font-bold">Intent Agent</span> uses these constraints to filter research papers and set the appropriate depth for the 12-week sequence.
            </p>
          </div>
        </div>

        <button 
          @click="handleGenerate"
          :disabled="(!inputText && !selectedFile) || isProcessing"
          class="w-full group relative overflow-hidden bg-brand-emerald text-brand-navy py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] disabled:opacity-30 disabled:grayscale transition-all"
        >
          <span v-if="!isProcessing" class="flex items-center gap-3">
            Initialize GLM <LucideSparkles :size="20" />
          </span>
          <span v-else class="flex items-center gap-3">
            Analyzing... <div class="w-4 h-4 border-2 border-brand-navy/30 border-t-brand-navy rounded-full animate-spin"></div>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>