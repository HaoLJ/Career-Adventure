<script setup lang="ts">
import TabBar from '@/components/TabBar.vue'
import { ref, onMounted, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import { BookOpen, Sparkles, Activity, Coins, ChevronRight, CheckSquare } from 'lucide-vue-next'

const tasks = ref<any[]>([])
const loading = ref(true)
const activeTab = ref('all')

const tabs = [
  { id: 'all', name: '全部' },
  { id: 'training', name: '培训' },
  { id: 'share', name: '分享' },
  { id: 'sports', name: '运动' },
]

const fetchTasks = async () => {
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    tasks.value = data || []
  } catch (err) {
    console.error('Error fetching tasks:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchTasks()
})

const filteredTasks = computed(() => {
  if (activeTab.value === 'all') return tasks.value
  return tasks.value.filter(t => t.task_type === activeTab.value)
})

const getTaskIcon = (type: string) => {
  switch(type) {
    case 'training': return BookOpen;
    case 'share': return Sparkles;
    case 'sports': return Activity;
    default: return BookOpen;
  }
}
</script>

<template>
  <div class="min-h-screen pb-20 px-4 pt-8">
    <!-- Header -->
    <div class="mb-6 flex flex-col items-center">
      <div class="w-16 h-16 bg-yellow-400 border-4 border-slate-900 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-2">
        <BookOpen class="w-8 h-8 text-slate-900" />
      </div>
      <h1 class="text-3xl game-title text-slate-900">任务大厅</h1>
      <p class="text-slate-600 font-bold text-sm mt-1">完成悬赏，获取战利品！</p>
    </div>

    <!-- Tabs (Pill Buttons) -->
    <div class="flex space-x-3 overflow-x-auto hide-scrollbar mb-6 pb-2">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        @click="activeTab = tab.id"
        class="border-4 border-slate-900 px-5 py-2 rounded-full font-black text-sm uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-1 active:shadow-none"
        :class="activeTab === tab.id ? 'bg-slate-900 text-yellow-400' : 'bg-white text-slate-900'"
      >
        {{ tab.name }}
      </button>
    </div>

    <!-- 任务列表 -->
    <div class="space-y-4">
      <div v-if="loading" class="text-center py-10">
        <div class="animate-spin rounded-full h-12 w-12 border-b-4 border-slate-900 mx-auto"></div>
      </div>

      <div v-else-if="filteredTasks.length === 0" class="game-card bg-slate-100 p-8 text-center border-dashed">
        <p class="font-bold text-slate-400 uppercase">该分类下暂无悬赏</p>
      </div>

      <div 
        v-else
        v-for="task in filteredTasks" 
        :key="task.id"
        class="game-card bg-white p-4 flex flex-col"
      >
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-start flex-1">
            <div class="w-14 h-14 rounded-xl border-4 border-slate-900 flex items-center justify-center mr-3 flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                 :class="{
                   'bg-purple-300': task.task_type === 'training',
                   'bg-cyan-300': task.task_type === 'share',
                   'bg-green-300': task.task_type === 'sports'
                 }">
              <BookOpen v-if="task.task_type === 'training'" class="w-8 h-8 text-slate-900" />
              <Sparkles v-else-if="task.task_type === 'share'" class="w-8 h-8 text-slate-900" />
              <Activity v-else-if="task.task_type === 'sports'" class="w-8 h-8 text-slate-900" />
              <CheckSquare v-else class="w-8 h-8 text-slate-900" />
            </div>
            <div class="pr-2">
              <h3 class="text-slate-900 font-black text-lg uppercase leading-tight">{{ task.title }}</h3>
              <p class="text-slate-600 font-bold text-xs mt-1 line-clamp-2">{{ task.description }}</p>
            </div>
          </div>
        </div>
        
        <div class="flex justify-between items-end mt-2 pt-3 border-t-4 border-slate-100">
          <div class="flex flex-col">
            <span class="text-[10px] font-black text-slate-400 uppercase mb-1">悬赏奖励</span>
            <div class="game-badge bg-yellow-400 text-slate-900 flex items-center w-max px-3 py-1 text-sm">
              <Coins class="w-4 h-4 mr-1" /> +{{ task.coins_reward }} G
            </div>
          </div>
          <button class="game-btn-secondary bg-indigo-500 px-6 py-2 text-sm">
            接受 <ChevronRight class="w-5 h-5 ml-1 stroke-[3px]" />
          </button>
        </div>
      </div>
    </div>
  </div>
  <TabBar />
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
