<script setup lang="ts">
import TabBar from '@/components/TabBar.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { supabase } from '@/lib/supabase'
import { Coins, ThumbsUp, Activity, BookOpen, ChevronRight, Sparkles, CheckSquare } from 'lucide-vue-next'

const userStore = useUserStore()
const router = useRouter()

const recommendedTasks = ref<any[]>([])
const loading = ref(true)

const fetchTasks = async () => {
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('is_active', true)
      .limit(3)
    
    if (error) throw error
    recommendedTasks.value = data || []
  } catch (err) {
    console.error('Error fetching tasks:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchTasks()
})

const navigateTo = (path: string) => {
  router.push(path)
}

const getTaskIcon = (type: string) => {
  switch(type) {
    case 'training': return BookOpen;
    case 'share': return Sparkles;
    case 'sports': return Activity;
    default: return CheckSquare;
  }
}
</script>

<template>
  <div class="min-h-screen pb-20 pt-10 px-4">
    <!-- Header Area: 玩家资料卡 -->
    <div class="game-card p-4 bg-indigo-100 flex justify-between items-center mb-6">
      <div class="flex items-center">
        <div class="w-14 h-14 bg-indigo-500 rounded-xl border-4 border-slate-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] mr-4 transform -rotate-6">
          <span class="text-white font-black text-2xl">{{ userStore.currentUser?.name?.charAt(0) }}</span>
        </div>
        <div>
          <div class="game-badge bg-yellow-400 text-slate-900 inline-block mb-1">1号玩家</div>
          <h1 class="text-xl font-black text-slate-900 uppercase">{{ userStore.currentUser?.name }}</h1>
        </div>
      </div>
      <!-- 装饰性设置图标 -->
      <div class="w-10 h-10 rounded-full border-4 border-slate-900 bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-0.5 active:shadow-none transition-all">
        <Activity class="w-5 h-5 text-slate-900" />
      </div>
    </div>

    <!-- 金币卡片: Loot Box -->
    <div class="game-card bg-yellow-300 p-5 mb-8 relative overflow-visible">
      <!-- 装饰金币 -->
      <div class="absolute -right-4 -top-4 w-16 h-16 bg-yellow-400 rounded-full border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center animate-pulse z-10">
        <Coins class="w-8 h-8 text-slate-900" />
      </div>
      
      <p class="text-slate-900 font-black uppercase tracking-wider text-sm">我的战利品 (金币)</p>
      <div class="flex items-baseline mt-2 mb-4">
        <span class="text-5xl font-black text-slate-900 tracking-tighter" style="-webkit-text-stroke: 1px #0f172a;">{{ userStore.currentUser?.coins_balance || 0 }}</span>
        <span class="ml-2 text-lg font-bold text-slate-800">G</span>
      </div>
      
      <div class="flex justify-between items-end">
        <div class="bg-white border-2 border-slate-900 rounded-lg px-3 py-1 font-bold text-xs shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
          累计获取: {{ userStore.currentUser?.total_coins || 0 }}
        </div>
        <button @click="navigateTo('/mall')" class="game-btn-secondary px-4 py-2 text-xs bg-indigo-500 hover:bg-indigo-400">
          进入商店 <ChevronRight class="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>

    <!-- 快捷入口: ACTION BUTTONS -->
    <h2 class="game-title text-lg mb-3">快捷指令</h2>
    <div class="grid grid-cols-3 gap-4 mb-8">
      <button @click="navigateTo('/interaction')" class="game-card bg-pink-300 p-3 flex flex-col items-center justify-center active:scale-95 transition-transform hover:-translate-y-1">
        <ThumbsUp class="w-8 h-8 text-slate-900 mb-2" />
        <span class="text-xs font-black text-slate-900 uppercase">点赞</span>
      </button>
      <button @click="navigateTo('/task/list')" class="game-card bg-cyan-300 p-3 flex flex-col items-center justify-center active:scale-95 transition-transform hover:-translate-y-1">
        <Activity class="w-8 h-8 text-slate-900 mb-2" />
        <span class="text-xs font-black text-slate-900 uppercase">冲刺</span>
      </button>
      <button @click="navigateTo('/task/list')" class="game-card bg-purple-300 p-3 flex flex-col items-center justify-center active:scale-95 transition-transform hover:-translate-y-1">
        <BookOpen class="w-8 h-8 text-slate-900 mb-2" />
        <span class="text-xs font-black text-slate-900 uppercase">修炼</span>
      </button>
    </div>

    <!-- 推荐任务: DAILY QUESTS -->
    <div class="flex justify-between items-end mb-4">
      <h2 class="game-title text-lg">每日悬赏</h2>
      <button @click="navigateTo('/task/list')" class="text-xs font-bold text-indigo-600 uppercase border-b-2 border-indigo-600">
        查看全部
      </button>
    </div>

    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="game-card bg-white p-4 animate-pulse">
        <div class="flex items-center">
          <div class="w-12 h-12 bg-slate-200 rounded-xl border-4 border-slate-300 mr-4"></div>
          <div class="flex-1">
            <div class="h-4 bg-slate-200 rounded-full w-1/2 mb-2"></div>
            <div class="h-3 bg-slate-200 rounded-full w-3/4"></div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else-if="recommendedTasks.length > 0" class="space-y-4">
      <div 
        v-for="task in recommendedTasks" 
        :key="task.id"
        @click="navigateTo('/task/list')"
        class="game-card bg-white p-4 flex items-center justify-between active:translate-y-1 active:shadow-none transition-all cursor-pointer hover:bg-slate-50"
      >
        <div class="flex items-center">
          <div class="w-12 h-12 rounded-xl border-4 border-slate-900 flex items-center justify-center mr-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
               :class="{
                 'bg-purple-300': task.task_type === 'training',
                 'bg-cyan-300': task.task_type === 'share',
                 'bg-green-300': task.task_type === 'sports'
               }">
            <BookOpen v-if="task.task_type === 'training'" class="w-6 h-6 text-slate-900" />
            <Sparkles v-else-if="task.task_type === 'share'" class="w-6 h-6 text-slate-900" />
            <Activity v-else-if="task.task_type === 'sports'" class="w-6 h-6 text-slate-900" />
            <CheckSquare v-else class="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <h3 class="font-black text-slate-900 text-sm uppercase">{{ task.title }}</h3>
            <p class="text-slate-500 text-xs font-bold mt-1 line-clamp-1">{{ task.description }}</p>
          </div>
        </div>
        <div class="flex flex-col items-end justify-center ml-2">
          <span class="game-badge bg-yellow-400 mb-1">+{{ task.coins_reward }} G</span>
        </div>
      </div>
    </div>
    
    <div v-else class="game-card bg-slate-100 p-8 text-center border-dashed">
      <p class="font-bold text-slate-400 uppercase">暂无活跃悬赏</p>
    </div>
  </div>
  <TabBar />
</template>
