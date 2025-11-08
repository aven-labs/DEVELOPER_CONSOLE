import type { UseFormReturn } from 'react-hook-form'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Upload } from 'lucide-react'
import type { AgentFormData } from '@/lib/validations/agent'

interface BasicInformationProps {
  form: UseFormReturn<AgentFormData>
}

export function BasicInformation({ form }: BasicInformationProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl  text-foreground mb-2">Basic Information</h2>
        <p className="text-sm text-muted-foreground">
          Provide the basic details about your agent
        </p>
      </div>

      <div className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Name *</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter agent name"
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
          name="website_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Website URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://example.com"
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
          name="author"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Author *</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter author name"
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
          name="terms_and_condition"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Terms and Condition URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://example.com/terms"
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
          name="privacy_policy"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground">Privacy Policy URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://example.com/privacy"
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
          name="logo"
          render={({ field: { value, onChange, ...field } }) => (
            <FormItem>
              <FormLabel className="text-foreground">Logo</FormLabel>
              <FormControl>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" />
                    <span className="text-sm text-foreground">Upload Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) onChange(file)
                      }}
                      {...field}
                    />
                  </label>
                  {value && (
                    <span className="text-sm text-muted-foreground">
                      {value.name}
                    </span>
                  )}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_offline"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-lg p-4 bg-muted">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-foreground cursor-pointer">
                  Offline Mode
                </FormLabel>
                <p className="text-sm text-muted-foreground">
                  Enable if this agent works offline
                </p>
              </div>
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}

