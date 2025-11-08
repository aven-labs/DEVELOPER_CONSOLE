import { useNavigate } from 'react-router-dom'
import { Bot, ExternalLink, Globe } from 'lucide-react'
import type { AgentWithBuilds } from '@/types'

interface AgentsProps {
  agents?: AgentWithBuilds[]
  onAddAgent?: () => void
}

export function Agents({ agents = []}: AgentsProps) {
  const navigate = useNavigate()
  const hasAgents = agents && agents.length > 0

  return hasAgents ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {agents.map((agent) => (
        <div
          key={agent.id}
          onClick={() => navigate(`/agents/${agent.id}`)}
          className="group border rounded-xl p-6 bg-muted hover:bg-muted/80 transition-all cursor-pointer space-y-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {agent.logo_url ? (
                <img 
                  src={agent.logo_url} 
                  alt={agent.name} 
                  className="w-12 h-12 rounded-lg object-contain"
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <Bot className="w-6 h-6 text-primary-foreground" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-foreground truncate">
                  {agent.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  by {agent.author}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {agent.is_offline && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary">
                Offline
              </span>
            )}
            {agent.website_url && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted-foreground/20 text-muted-foreground flex items-center gap-1">
                <Globe className="w-3 h-3" />
                Website
              </span>
            )}
            {agent.builds && agent.builds.length > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent">
                {agent.builds.length} Build{agent.builds.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="flex flex-col -mt-6 h-full items-center justify-center py-12 space-y-4">
      <div className="space-y-4">
        <h3 className="text-4xl text-foreground">
          No agents listed
        </h3>
        <p className="text-sm text-muted-foreground max-w-md">
          You haven't created any agents yet. Get started by adding your first agent to begin building.
        </p>
      </div>
    </div>
  )
}

