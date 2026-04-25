<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  LucideBrainCircuit, 
  LucideSearch, 
  LucideListOrdered, 
  LucideCheckCircle2,
  LucideLoader2
} from 'lucide-vue-next'

const router = useRouter()
const currentStep = ref(0)

const steps = [
  { id: 'intent', name: 'Intent Agent', desc: 'Parsing raw notes into learning outcomes...', icon: LucideBrainCircuit },
  { id: 'research', name: 'Research Agent', desc: 'Syncing with Scholar & News APIs...', icon: LucideSearch },
  { id: 'sequencing', name: 'Sequencing Agent', desc: 'Organizing 12-week progression...', icon: LucideListOrdered }
]

onMounted(() => {
  // Simulate the GLM Orchestrator moving through the Agent Layer
  const interval = setInterval(() => {
    if (currentStep.value < steps.length - 1) {
      currentStep.value++
    } else {
      clearInterval(interval)
      // Once finished, move to the Output Layer (Task 2.1)
      setTimeout(() => router.push('/app/dashboard'), 1500)
    }
  }, 3000) // 3 seconds per agent reasoning
})
</script>

<template>
  <div class="max-w-2xl mx-auto py-20">
    <div class="text-center mb-16">
      <h2 class="text-3xl font-black mb-4">GLM Orchestrator is Reasoning</h2>
      <p class="text-gray-400 italic">"Deciding which agent to use and passing outputs..."</p>
    </div>

    <div class="space-y-6">
      <div 
        v-for="(step, index) in steps" 
        :key="step.id"
        :class="[
          'glass-card p-8 flex items-center gap-6 transition-all duration-500',
          currentStep === index ? 'border-brand-emerald bg-brand-emerald/10 scale-105' : 'opacity-40 grayscale'
        ]"
      >
        <div class="relative">
          <div :class="[
            'w-14 h-14 rounded-2xl flex items-center justify-center transition-colors',
            currentStep >= index ? 'bg-brand-emerald text-brand-navy' : 'bg-white/5 text-gray-500'
          ]">
            <component :is="step.icon" :size="28" />
          </div>
          <div v-if="currentStep > index" class="absolute -top-2 -right-2 bg-brand-navy rounded-full text-brand-emerald">
            <LucideCheckCircle2 :size="20" fill="currentColor" class="text-brand-navy" />
          </div>
        </div>

        <div class="flex-1">
          <h3 class="font-bold text-xl">{{ step.name }}</h3>
          <p class="text-sm text-gray-400">{{ step.desc }}</p>
        </div>

        <div v-if="currentStep === index" class="animate-spin text-brand-emerald">
          <LucideLoader2 :size="24" />
        </div>
      </div>
    </div>

    <div class="mt-16 p-6 bg-black/40 rounded-2xl border border-white/5 font-mono text-xs text-gray-500">
      <p class="text-brand-emerald mb-2 tracking-widest uppercase font-bold">State Log:</p>
      <div class="space-y-1">
        <p v-if="currentStep >= 0">> [Intent] Raw data converted to JSON structure.</p>
        <p v-if="currentStep >= 1">> [Research] 4 recent papers found for "Transformer Architectures".</p>
        <p v-if="currentStep >= 2">> [Sequencing] Prerequisites validated against UM CS core.</p>
      </div>
    </div>
  </div>
</template>