import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Navbar } from '@/components/dashboard'
import { BasicInformation, AgentDetails, OfflineBuilds } from '@/components/agent-form'
import { agentSchema, type AgentFormData } from '@/lib/validations/agent'
import { Form } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { staticConfig } from '@/config/static'
import { useAgentStore } from '@/store/agent.store'
import { ScrollArea } from '@/components/ui/scroll-area'

export function AddAgent() {
  const navigate = useNavigate()
  const { createAgent, loading } = useAgentStore()

  const form = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema) as any,
    defaultValues: {
      name: '',
      website_url: '',
      terms_and_condition: '',
      privacy_policy: '',
      is_offline: false,
      author: '',
      access_url: '',
      data_json_endpoint: '',
      builds: [],
    },
    mode: 'onChange',
  })

  const isOffline = form.watch('is_offline')

  const onSubmit = async (data: AgentFormData) => {
    try {
      await createAgent(data)
      toast.success('Agent created successfully!')
      navigate('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Failed to create agent')
    }
  }

  return (
    <div className="h-screen overflow-clip flex flex-col bg-background">
      <Navbar />
      <ScrollArea className='h-[calc(100vh-64px)]'>
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto space-y-8">

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                <div className='flex border-b pb-6 items-center justify-between'>
                  <div>
                    <h1 className="text-4xl text-foreground">Add Agent</h1>
                    <p className="text-sm text-muted-foreground mt-2">
                      Create a new {staticConfig.assistantName} agent
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate('/dashboard')}
                      className="border-border bg-background hover:bg-muted"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
                    >
                      {loading ? 'Creating...' : 'Create Agent'}
                    </Button>
                  </div>
                </div>
                <div className="space-y-6">
                  <BasicInformation form={form} />
                </div>

                <div className="space-y-6">
                  <AgentDetails form={form} />
                </div>

                {isOffline && (
                  <div className="space-y-6">
                    <OfflineBuilds form={form} />
                  </div>
                )}


              </form>
            </Form>
          </div>
        </main>
      </ScrollArea>
    </div>
  )
}

