<script setup>
import { ref } from 'vue'
import { 
  LucideArrowLeft, 
  LucideGitCompare, 
  LucideZap, 
  LucideArrowRight, 
  LucideCheck, 
  LucideX,
  LucideRefreshCcw
} from 'lucide-vue-next'

const isApproved = ref(false)

const diffData = {
  week: 4,
  topic: "Large Language Models",
  current: {
    content: "Focus on RNNs, LSTMs, and basic Attention mechanisms. Assessment: 10% Quiz on Sequence models.",
    source: "Standard 2022 Curriculum"
  },
  suggested: {
    content: "Transition to Transformer-only architectures. Focus on RoPE (Rotary Positional Embeddings) and FlashAttention-2 optimization. Assessment: 10% Lab on Tokenizer efficiency.",
    source: "Research Agent: 2026 DeepSeek-V3 Technical Report"
  }
}
</script>

<template>
  <div class="space-y-8 animate-in fade-in duration-700">
    <div class="flex justify-between items-center">
      <router-link to="/app/dashboard" class="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
        <LucideArrowLeft :size="18" /> Back to Orchestrator
      </router-link>
      <div class="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-500 text-xs font-bold uppercase tracking-widest">
        <LucideRefreshCcw :size="14" class="animate-spin-slow" /> Research Drift Detected
      </div>
    </div>

    <div>
      <h1 class="text-4xl font-black tracking-tight mb-2">Version <span class="text-brand-emerald">Comparison</span></h1>
      <p class="text-gray-400">The Research Agent has found a 84% mismatch between current Week {{ diffData.week }} content and recent publications.</p>
    </div>

    <div class="grid md:grid-cols-2 gap-8 relative">
      <div class="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-brand-emerald rounded-full border-4 border-brand-navy items-center justify-center text-brand-navy shadow-[0_0_30px_rgba(16,185,129,0.4)]">
        <LucideArrowRight :size="24" />
      </div>

      <div class="glass-card p-8 border-red-500/10 bg-red-500/[0.02]">
        <div class="flex items-center gap-3 mb-6">
          <div class="px-3 py-1 rounded-md bg-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest">v1.2 - Current</div>
        </div>
        <h3 class="text-xl font-bold mb-4">Old Topic: {{ diffData.topic }}</h3>
        <p class="text-gray-500 leading-relaxed italic mb-8">"{{ diffData.current.content }}"</p>
        <div class="text-[10px] text-gray-600 font-mono">SOURCE: {{ diffData.current.source }}</div>
      </div>

      <div class="glass-card p-8 border-brand-emerald/30 bg-brand-emerald/[0.04]">
        <div class="flex items-center gap-3 mb-6">
          <div class="px-3 py-1 rounded-md bg-brand-emerald/20 text-brand-emerald text-[10px] font-black uppercase tracking-widest">v2.0 - Suggested</div>
        </div>
        <h3 class="text-xl font-bold mb-4 text-brand-emerald">New Topic: {{ diffData.topic }}</h3>
        <p class="text-white leading-relaxed mb-8">"{{ diffData.suggested.content }}"</p>
        <div class="text-[10px] text-brand-emerald/60 font-mono">SOURCE: {{ diffData.suggested.source }}</div>
      </div>
    </div>

    <div class="glass-card p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-white/10">
      <div>
        <h4 class="font-bold text-lg">Merge this update?</h4>
        <p class="text-sm text-gray-500 italic">This will trigger a version increment and update the Content Library.</p>
      </div>
      <div class="flex gap-4 w-full md:w-auto">
        <button class="flex-1 md:flex-none px-8 py-4 rounded-2xl border border-white/10 font-bold text-gray-400 hover:bg-white/5 transition-all flex items-center justify-center gap-2">
          <LucideX :size="18" /> Reject
        </button>
        <button @click="isApproved = true" class="flex-1 md:flex-none px-10 py-4 rounded-2xl bg-brand-emerald text-brand-navy font-black text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-all">
          <LucideCheck :size="20" /> Commit Update
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-spin-slow {
  animation: spin 3s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>