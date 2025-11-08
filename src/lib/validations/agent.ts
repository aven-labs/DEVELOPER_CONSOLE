import { z } from 'zod'

export const agentSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  website_url: z.string().url('Invalid URL').optional().or(z.literal('')),
  terms_and_condition: z.string().url('Invalid URL').optional().or(z.literal('')),
  privacy_policy: z.string().url('Invalid URL').optional().or(z.literal('')),
  is_offline: z.boolean(),
  logo: z.instanceof(File).optional(),
  author: z.string().min(1, 'Author is required'),
  access_url: z.string().url('Invalid URL').optional().or(z.literal('')),
  data_json_endpoint: z.string().url('Invalid URL').optional().or(z.literal('')),
  builds: z.array(z.object({
    platform: z.enum(['windows', 'mac', 'android', 'iphone', 'linux']),
    description: z.string().optional(),
    how_it_works: z.string().optional(),
    access_required: z.string().optional(),
    build_file_url: z.string().url('Invalid URL').optional().or(z.literal('')),
  })).optional(),
})

export type AgentFormData = z.infer<typeof agentSchema>

