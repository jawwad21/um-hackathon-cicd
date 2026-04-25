<script setup>
import { LucideLock, LucideMail, LucideArrowRight } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6 relative">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-emerald/5 blur-[120px] rounded-full pointer-events-none"></div>

    <div class="glass-card w-full max-w-md p-10 relative z-10 border-white/10">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-black tracking-tight mb-2">Welcome Back</h2>
        <p class="text-gray-400">Access your ILHAM.ai Dashboard</p>
      </div>

      <form @submit.prevent class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-gray-400 mb-2">University Email</label>
          <div class="relative">
            <LucideMail class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="18" />
            <input type="email" placeholder="name@university.edu" class="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-400 mb-2">Password</label>
          <div class="relative">
            <LucideLock class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="18" />
            <input type="password" placeholder="••••••••" class="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all" />
          </div>
        </div>

        <button class="w-full bg-brand-emerald text-brand-navy py-4 rounded-xl font-black flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">
          Sign In <LucideArrowRight :size="18" />
        </button>
      </form>

      <div class="mt-8 text-center text-sm">
        <span class="text-gray-500">New to the platform?</span>
        <router-link to="/register" class="text-brand-emerald font-bold ml-2 hover:underline">Create Faculty Account</router-link>
      </div>
    </div>
  </div>
</template>