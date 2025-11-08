export interface Agent {
  id: string
  user_id: string
  name: string
  website_url?: string | null
  terms_and_condition?: string | null
  privacy_policy?: string | null
  is_offline: boolean
  logo_url?: string | null
  author: string
  access_url?: string | null
  data_json_endpoint?: string | null
  created_at: string
  updated_at: string
}

export interface AgentBuild {
  id: string
  agent_id: string
  platform: 'windows' | 'mac' | 'android' | 'iphone' | 'linux'
  description?: string | null
  how_it_works?: string | null
  access_required?: string | null
  build_file_url?: string | null
  created_at: string
  updated_at: string
}

export interface AgentWithBuilds extends Agent {
  builds?: AgentBuild[]
}

export interface CreateAgentData {
  name: string
  website_url?: string
  terms_and_condition?: string
  privacy_policy?: string
  is_offline: boolean
  logo?: File
  author: string
  access_url?: string
  data_json_endpoint?: string
  builds?: Array<{
    platform: 'windows' | 'mac' | 'android' | 'iphone' | 'linux'
    description?: string
    how_it_works?: string
    access_required?: string
    build_file_url?: string
  }>
}

