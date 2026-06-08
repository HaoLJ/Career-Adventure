<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { Gamepad2, UserCircle2, ArrowRight, Loader2 } from 'lucide-vue-next'

const userStore = useUserStore()
const router = useRouter()

const employeeId = ref('')
const name = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  if (!employeeId.value || !name.value) {
    errorMessage.value = '请输入工号和姓名'
    return
  }

  try {
    loading.value = true
    errorMessage.value = ''
    await userStore.login(employeeId.value, name.value)
    router.replace('/home')
  } catch (error: any) {
    errorMessage.value = error.message || '登录失败，请重试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-indigo-50">
    <!-- 装饰背景 -->
    <div class="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] animate-bounce pointer-events-none"></div>
    <div class="absolute bottom-20 right-10 w-16 h-16 bg-pink-400 rounded-xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-12 pointer-events-none"></div>
    <div class="absolute top-40 right-20 w-10 h-10 bg-cyan-400 rounded-full border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] pointer-events-none"></div>

    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
      <!-- 游戏 Logo 区域 -->
      <div class="mx-auto h-24 w-24 bg-yellow-400 rounded-3xl flex items-center justify-center border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-8 transform -rotate-3">
        <Gamepad2 class="h-12 w-12 text-slate-900" />
      </div>
      <h2 class="text-center text-4xl game-title text-indigo-600 mb-2" style="-webkit-text-stroke: 2px #0f172a;">
        职场探险记
      </h2>
      <p class="text-center text-sm font-bold text-slate-700 bg-white inline-block px-4 py-1 rounded-full border-2 border-slate-900 mx-auto block w-max shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] mb-8">
        按下开始键加入游戏
      </p>

      <!-- 登录卡片 -->
      <div class="game-card p-6 sm:px-10">
        <form class="space-y-6" @submit.prevent="handleLogin">
          <div>
            <label for="employeeId" class="block text-sm font-black text-slate-900 mb-2 uppercase">
              玩家工号
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserCircle2 class="h-6 w-6 text-slate-400" />
              </div>
              <input
                id="employeeId"
                v-model="employeeId"
                type="text"
                required
                class="game-input block w-full pl-12"
                placeholder="如: EMP001"
              />
            </div>
          </div>

          <div>
            <label for="name" class="block text-sm font-black text-slate-900 mb-2 uppercase">
              角色昵称 (姓名)
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserCircle2 class="h-6 w-6 text-slate-400" />
              </div>
              <input
                id="name"
                v-model="name"
                type="text"
                required
                class="game-input block w-full pl-12"
                placeholder="请输入您的姓名"
              />
            </div>
          </div>

          <div v-if="errorMessage" class="text-red-500 font-bold text-sm text-center bg-red-100 p-2 rounded-xl border-2 border-red-500">
            {{ errorMessage }}
          </div>

          <div class="pt-4">
            <button
              type="submit"
              :disabled="loading"
              class="game-btn-primary w-full py-4 text-xl"
            >
              <Loader2 v-if="loading" class="animate-spin h-6 w-6 mr-2" />
              <span v-else class="flex items-center">
                开始游戏
                <ArrowRight class="ml-2 h-6 w-6 stroke-[3px]" />
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
