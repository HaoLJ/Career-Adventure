import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'

export interface User {
  id: string
  employee_id: string
  name: string
  department: string
  coins_balance: number
  total_coins: number
}

export const useUserStore = defineStore('user', () => {
  const currentUser = ref<User | null>(null)
  const isAuthenticated = ref(false)

  const storageKey = 'employee_user'

  const login = async (employeeId: string, name: string) => {
    // Demo implementation: Find user by employee_id or create new
    let { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('employee_id', employeeId)
      .single()

    if (error && error.code !== 'PGRST116') {
      throw error
    }

    if (!user) {
      // Auto-register for demo
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert([
          {
            employee_id: employeeId,
            name: name,
            department: 'Demo Department',
            coins_balance: 100, // Initial bonus
            total_coins: 100
          }
        ])
        .select()
        .single()

      if (createError) throw createError
      user = newUser
    }

    currentUser.value = user
    isAuthenticated.value = true

    localStorage.setItem(storageKey, JSON.stringify(user))
  }

  const logout = () => {
    currentUser.value = null
    isAuthenticated.value = false
    localStorage.removeItem(storageKey)
  }

  const checkAuth = () => {
    const storedUser = localStorage.getItem(storageKey)
    if (storedUser) {
      currentUser.value = JSON.parse(storedUser)
      isAuthenticated.value = true
    }
  }

  const updateCoins = (amount: number) => {
    if (currentUser.value) {
      currentUser.value.coins_balance += amount
      if (amount > 0) {
        currentUser.value.total_coins += amount
      }
      localStorage.setItem(storageKey, JSON.stringify(currentUser.value))
    }
  }

  return {
    currentUser,
    isAuthenticated,
    login,
    logout,
    checkAuth,
    updateCoins
  }
})
