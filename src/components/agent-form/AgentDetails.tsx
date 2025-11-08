import { useState } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, X, ExternalLink } from 'lucide-react'
import type { AgentFormData } from '@/lib/validations/agent'

interface AgentDetailsProps {
  form: UseFormReturn<AgentFormData>
}

export function AgentDetails({ form }: AgentDetailsProps) {
  const [jsonPreview, setJsonPreview] = useState<any>(null)
  const [isLoadingJson, setIsLoadingJson] = useState(false)
  const [jsonError, setJsonError] = useState<string | null>(null)
  const dataJsonEndpoint = form.watch('data_json_endpoint')

  const handleFetchJson = async () => {
    const endpoint = form.getValues('data_json_endpoint')
    if (!endpoint) return

    setIsLoadingJson(true)
    setJsonError(null)
    try {
      const response = await fetch(endpoint)
      if (!response.ok) {
        throw new Error('Failed to fetch JSON')
      }
      const json = await response.json()
      setJsonPreview(json)
    } catch (error) {
      setJsonError('Failed to fetch JSON from endpoint. Please check the URL.')
      setJsonPreview(null)
    } finally {
      setIsLoadingJson(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl  text-foreground mb-2">Agent Details</h2>
        <p className="text-sm text-muted-foreground">
          Configure agent access and data configuration
        </p>
      </div>

      <div className="space-y-4">
        <FormField
          control={form.control}
          name="access_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Access URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://api.example.com/verify"
                  className="bg-background border-border text-foreground"
                  {...field}
                />
              </FormControl>
              <p className="text-xs text-muted-foreground mt-1">
                Aven will send an access token. Use our API to verify the endpoint.
              </p>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="data_json_endpoint"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Data JSON Endpoint</FormLabel>
              <FormControl>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Input
                      type="url"
                      placeholder="https://api.example.com/data.json"
                      className="bg-background border-border text-foreground flex-1"
                      {...field}
                    />
                    <Button
                      type="button"
                      onClick={handleFetchJson}
                      disabled={!dataJsonEndpoint || isLoadingJson}
                      variant="outline"
                      className="border-border bg-background hover:bg-muted"
                    >
                      {isLoadingJson ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Enter the endpoint URL for data.json. See our documentation to create data.json
                  </p>
                  {jsonError && (
                    <p className="text-xs text-destructive">{jsonError}</p>
                  )}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {jsonPreview && (
          <div className="rounded-lg p-4 bg-muted">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-foreground">Preview JSON</h3>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setJsonPreview(null)
                  setJsonError(null)
                }}
                className="h-6 w-6 p-0"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
            <pre className="text-xs text-foreground overflow-auto max-h-64 bg-background p-3 rounded">
              {JSON.stringify(jsonPreview, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

