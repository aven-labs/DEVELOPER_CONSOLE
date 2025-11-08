import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Navbar, Agents } from '@/components/dashboard'
import { useAgentStore } from '@/store/agent.store'

export function Dashboard() {
  const navigate = useNavigate()
  const { agents, loading, fetchAgents, error } = useAgentStore()

  useEffect(() => {
    fetchAgents().catch((err) => {
      toast.error(err.message || 'Failed to load agents')
    })
  }, [fetchAgents])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const handleAddAgent = () => {
    navigate('/add-agent')
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Navbar />

      <main className="h-full px-4 sm:px-6 lg:px-8 py-8">
        <Agents agents={agents} onAddAgent={handleAddAgent} />
      </main>
    </div>
  )
}

