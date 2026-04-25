<script setup>
import { LucideZap, LucideArrowRight, LucideCheckCircle, LucideMousePointer2 } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen relative overflow-x-hidden">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-emerald/10 blur-[120px] rounded-full pointer-events-none"></div>
    
    <nav class="container mx-auto px-8 py-10 flex justify-between items-center relative z-20">
      <div class="flex items-center gap-3 group cursor-pointer">
        <div class="w-10 h-10 bg-brand-emerald rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
          <LucideZap class="text-brand-navy" :size="24" fill="currentColor" />
        </div>
        <span class="text-2xl font-black tracking-tighter">ILHAM<span class="text-brand-emerald">.ai</span></span>
      </div>
      <router-link to="/login" class="px-6 py-2.5 rounded-full bg-white text-brand-navy font-bold hover:scale-105 transition-transform">
        Enter Portal
      </router-link>
    </nav>

    <header class="container mx-auto px-6 py-20 text-center relative z-10">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium mb-10 hover:bg-white/10 transition-colors cursor-default">
        <span class="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
        v1.0 Now Open for UM Faculty
      </div>
      
      <h1 class="text-6xl md:text-8xl font-black tracking-tight leading-[1.1] mb-8">
        Engineering the <br />
        <span class="text-brand-emerald text-glow italic">Modern</span> Curriculum.
      </h1>
      
      <p class="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed mb-12">
        The first CI/CD pipeline built for education. Automate generation, 
        synchronize with real-world research, and evolve content in real-time.
      </p>

      <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <button class="w-full sm:w-auto bg-brand-emerald text-brand-navy px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-all">
          Build Your First Course <LucideArrowRight :size="22" />
        </button>
        <div class="flex items-center gap-4 text-gray-500 font-medium">
          <LucideCheckCircle :size="18" class="text-brand-emerald" /> No-code Setup
          <LucideCheckCircle :size="18" class="text-brand-emerald" /> RAG-Enabled
        </div>
      </div>
    </header>

    <section class="container mx-auto px-6 py-24 grid md:grid-cols-3 gap-6 relative z-10">
      <div class="md:col-span-2 glass-card p-10 flex flex-col justify-between min-h-[300px]">
        <div>
          <h3 class="text-3xl font-bold mb-4">Research-to-Lecture Bridge</h3>
          <p class="text-gray-400 text-lg max-w-md">Our agents scan Google Scholar and News APIs daily, suggesting updates to your slides when new breakthroughs are published.</p>
        </div>
        <div class="mt-8 p-4 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between">
          <span class="text-sm text-brand-emerald font-mono">Status: Researching AI Ethics v2.4...</span>
          <div class="flex -space-x-2">
            <div class="w-8 h-8 rounded-full bg-gray-700 border-2 border-brand-navy"></div>
            <div class="w-8 h-8 rounded-full bg-gray-600 border-2 border-brand-navy"></div>
          </div>
        </div>
      </div>
      
      <div class="glass-card p-10 bg-brand-emerald/5 border-brand-emerald/20">
        <LucideMousePointer2 class="text-brand-emerald mb-6" :size="40" />
        <h3 class="text-2xl font-bold mb-4">Intent Parsing</h3>
        <p class="text-gray-400">Turn messy notes into a 12-week structured syllabus in under 60 seconds.</p>
      </div>
    </section>
  </div>
</template>