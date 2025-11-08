import { create } from 'zustand'
import { agentService } from '@/services/agent'
import type { AgentWithBuilds, CreateAgentData } from '@/types'

interface AgentStore {
  agents: AgentWithBuilds[]
  loading: boolean
  error: string | null
  fetchAgents: () => Promise<void>
  getAgentById: (id: string) => Promise<AgentWithBuilds>
  createAgent: (data: CreateAgentData) => Promise<AgentWithBuilds>
  updateAgent: (id: string, data: Partial<CreateAgentData>) => Promise<AgentWithBuilds>
  deleteAgent: (id: string) => Promise<void>
  clearError: () => void
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: [],
  loading: false,
  error: null,

  clearError: () => set({ error: null }),

  getAgentById: async (id: string) => {
    try {
      set({ loading: true, error: null })
      const agent = await agentService.getAgentById(id)
      if (!agent) throw new Error('Agent not found')
      set({ loading: false })
      return agent
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch agent', loading: false })
      throw error
    }
  },

  fetchAgents: async () => {
    try {
      set({ loading: true, error: null })
      const { data: { user } } = await import('@/lib/supabase').then(m => m.supabase.auth.getUser())
      if (!user) throw new Error('User not authenticated')

      const agents = await agentService.getAgentsByUserId(user.id)
      set({ agents, loading: false })
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch agents', loading: false })
      throw error
    }
  },

  createAgent: async (data: CreateAgentData) => {
    try {
      set({ loading: true, error: null })
      const agent = await agentService.createAgent(data)
      set((state) => ({
        agents: [agent, ...state.agents],
        loading: false,
      }))
      return agent
    } catch (error: any) {
      set({ error: error.message || 'Failed to create agent', loading: false })
      throw error
    }
  },

  updateAgent: async (id: string, data: Partial<CreateAgentData>) => {
    try {
      set({ loading: true, error: null })
      const agent = await agentService.updateAgent(id, data)
      set((state) => ({
        agents: state.agents.map(a => a.id === id ? agent : a),
        loading: false,
      }))
      return agent
    } catch (error: any) {
      set({ error: error.message || 'Failed to update agent', loading: false })
      throw error
    }
  },

  deleteAgent: async (id: string) => {
    try {
      set({ loading: true, error: null })
      await agentService.deleteAgent(id)
      set((state) => ({
        agents: state.agents.filter(a => a.id !== id),
        loading: false,
      }))
    } catch (error: any) {
      set({ error: error.message || 'Failed to delete agent', loading: false })
      throw error
    }
  },
}))

