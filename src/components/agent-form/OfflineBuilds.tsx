import type { UseFormReturn } from 'react-hook-form'
import { useFieldArray } from 'react-hook-form'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Plus, X, Link as LinkIcon } from 'lucide-react'
import type { AgentFormData } from '@/lib/validations/agent'

interface OfflineBuildsProps {
  form: UseFormReturn<AgentFormData>
}

const platforms = [
  { value: 'windows', label: 'Windows' },
  { value: 'mac', label: 'macOS' },
  { value: 'android', label: 'Android' },
  { value: 'iphone', label: 'iPhone' },
  { value: 'linux', label: 'Linux' },
] as const

export function OfflineBuilds({ form }: OfflineBuildsProps) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'builds',
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl  text-foreground mb-2">Add Build</h2>
        <p className="text-sm text-muted-foreground">
          Configure builds for different platforms
        </p>
      </div>

      <div className="space-y-6">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="rounded-lg p-6 bg-muted space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">
                Build {index + 1}
              </h3>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => remove(index)}
                className="text-destructive hover:text-destructive"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <FormField
              control={form.control}
              name={`builds.${index}.platform`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Platform *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background border-border text-foreground">
                        <SelectValue placeholder="Select platform" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {platforms.map((platform) => (
                        <SelectItem key={platform.value} value={platform.value}>
                          {platform.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`builds.${index}.description`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter build description"
                      className="bg-background border-border text-foreground min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`builds.${index}.how_it_works`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">How it Works</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Explain how this build works"
                      className="bg-background border-border text-foreground min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`builds.${index}.access_required`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Access Required</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter access requirements"
                      className="bg-background border-border text-foreground"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`builds.${index}.build_file_url`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground">Build File URL</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                      <LinkIcon className="w-4 h-4 text-muted-foreground" />
                      <Input
                        type="url"
                        placeholder="https://example.com/build/file.zip"
                        className="bg-background border-border text-foreground"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={() => append({ platform: 'windows', description: '', how_it_works: '', access_required: '', build_file_url: '' })}
          className="w-full border-border bg-background hover:bg-muted"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Build
        </Button>
      </div>
    </div>
  )
}

