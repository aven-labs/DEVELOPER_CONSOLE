import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Navbar } from '@/components/dashboard'
import { Button } from '@/components/ui/button'
import { useAgentStore } from '@/store/agent.store'
import { 
  ArrowLeft, 
  Edit, 
  Globe, 
  Link as LinkIcon, 
  FileText, 
  Download,
  Bot,
  ExternalLink
} from 'lucide-react'
import type { AgentWithBuilds } from '@/types'

const platformLabels: Record<string, string> = {
  windows: 'Windows',
  mac: 'macOS',
  android: 'Android',
  iphone: 'iPhone',
  linux: 'Linux',
}

export function AgentDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getAgentById, loading } = useAgentStore()
  const [agent, setAgent] = useState<AgentWithBuilds | null>(null)

  useEffect(() => {
    if (id) {
      getAgentById(id)
        .then(setAgent)
        .catch((error: any) => {
          toast.error(error.message || 'Failed to load agent')
          navigate('/dashboard')
        })
    }
  }, [id, getAgentById, navigate])

  const handleEdit = () => {
    navigate(`/agents/${id}/edit`)
  }

  if (loading || !agent) {
    return (
      <div className="h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-sm text-muted-foreground">Loading agent...</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="h-screen overflow-clip flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-4xl text-foreground">{agent.name}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  by {agent.author}
                </p>
              </div>
            </div>
            <Button
              onClick={handleEdit}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="rounded-xl p-6 bg-muted space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Basic Information</h2>
                <div className="space-y-3">
                  {agent.logo_url && (
                    <div className="flex items-center gap-3">
                      <img 
                        src={agent.logo_url} 
                        alt={agent.name} 
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="text-foreground font-medium">{agent.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Author</p>
                    <p className="text-foreground font-medium">{agent.author}</p>
                  </div>
                  {agent.website_url && (
                    <div>
                      <p className="text-sm text-muted-foreground">Website</p>
                      <a 
                        href={agent.website_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent flex items-center gap-1"
                      >
                        {agent.website_url}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Mode</p>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      agent.is_offline 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-accent/20 text-accent'
                    }`}>
                      {agent.is_offline ? 'Offline' : 'Online'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-6 bg-muted space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Links</h2>
                <div className="space-y-3">
                  {agent.terms_and_condition && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Terms and Condition</p>
                      <a 
                        href={agent.terms_and_condition} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent flex items-center gap-1 text-sm"
                      >
                        <LinkIcon className="w-4 h-4" />
                        View Terms
                      </a>
                    </div>
                  )}
                  {agent.privacy_policy && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Privacy Policy</p>
                      <a 
                        href={agent.privacy_policy} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent flex items-center gap-1 text-sm"
                      >
                        <LinkIcon className="w-4 h-4" />
                        View Privacy Policy
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl p-6 bg-muted space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Agent Details</h2>
                <div className="space-y-3">
                  {agent.access_url && (
                    <div>
                      <p className="text-sm text-muted-foreground">Access URL</p>
                      <a 
                        href={agent.access_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent flex items-center gap-1 text-sm break-all"
                      >
                        {agent.access_url}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                  {agent.data_json_endpoint && (
                    <div>
                      <p className="text-sm text-muted-foreground">Data JSON Endpoint</p>
                      <a 
                        href={agent.data_json_endpoint} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent flex items-center gap-1 text-sm break-all"
                      >
                        {agent.data_json_endpoint}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {agent.builds && agent.builds.length > 0 && (
                <div className="rounded-xl p-6 bg-muted space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Builds</h2>
                  <div className="space-y-4">
                    {agent.builds.map((build) => (
                      <div key={build.id} className="rounded-lg p-4 bg-background space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary">
                            {platformLabels[build.platform] || build.platform}
                          </span>
                          {build.build_file_url && (
                            <a
                              href={build.build_file_url}
                              download
                              className="text-primary hover:text-accent flex items-center gap-1 text-sm"
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </a>
                          )}
                        </div>
                        {build.description && (
                          <div>
                            <p className="text-sm text-muted-foreground">Description</p>
                            <p className="text-foreground text-sm">{build.description}</p>
                          </div>
                        )}
                        {build.how_it_works && (
                          <div>
                            <p className="text-sm text-muted-foreground">How it Works</p>
                            <p className="text-foreground text-sm">{build.how_it_works}</p>
                          </div>
                        )}
                        {build.access_required && (
                          <div>
                            <p className="text-sm text-muted-foreground">Access Required</p>
                            <p className="text-foreground text-sm">{build.access_required}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

