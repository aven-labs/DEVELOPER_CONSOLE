import { supabase } from '@/lib/supabase'
import type { AgentWithBuilds, CreateAgentData } from '@/types'

export class AgentService {
  async createAgent(data: CreateAgentData): Promise<AgentWithBuilds> {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    // Upload logo if provided
    let logoUrl: string | null = null
    if (data.logo) {
      const logoPath = `logos/${user.id}/${Date.now()}_${data.logo.name}`
      const { error: uploadError } = await supabase.storage
        .from('agent-assets')
        .upload(logoPath, data.logo)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('agent-assets')
        .getPublicUrl(logoPath)
      
      logoUrl = publicUrl
    }

    // Create agent record
    const { data: agent, error: agentError } = await supabase
      .from('agents')
      .insert({
        user_id: user.id,
        name: data.name,
        website_url: data.website_url && data.website_url.trim() ? data.website_url : null,
        terms_and_condition: data.terms_and_condition && data.terms_and_condition.trim() ? data.terms_and_condition : null,
        privacy_policy: data.privacy_policy && data.privacy_policy.trim() ? data.privacy_policy : null,
        is_offline: data.is_offline,
        logo_url: logoUrl,
        author: data.author,
        access_url: data.access_url && data.access_url.trim() ? data.access_url : null,
        data_json_endpoint: data.data_json_endpoint && data.data_json_endpoint.trim() ? data.data_json_endpoint : null,
      })
      .select()
      .single()

    if (agentError) throw agentError

    // Create build records
    if (data.builds && data.builds.length > 0) {
      const buildsToInsert = data.builds.map((build) => ({
        agent_id: agent.id,
        platform: build.platform,
        description: build.description || null,
        how_it_works: build.how_it_works || null,
        access_required: build.access_required || null,
        build_file_url: build.build_file_url && build.build_file_url.trim() ? build.build_file_url : null,
      }))

      const { error: buildsError } = await supabase
        .from('agent_builds')
        .insert(buildsToInsert)

      if (buildsError) throw buildsError
    }

    // Fetch agent with builds
    return this.getAgentById(agent.id)
  }

  async getAgentById(id: string): Promise<AgentWithBuilds> {
    const { data: agent, error: agentError } = await supabase
      .from('agents')
      .select('*')
      .eq('id', id)
      .single()

    if (agentError) throw agentError

    const { data: builds, error: buildsError } = await supabase
      .from('agent_builds')
      .select('*')
      .eq('agent_id', id)

    if (buildsError) throw buildsError

    return {
      ...agent,
      builds: builds || [],
    }
  }

  async getAgentsByUserId(userId: string): Promise<AgentWithBuilds[]> {
    const { data: agents, error: agentsError } = await supabase
      .from('agents')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (agentsError) throw agentsError

    if (!agents || agents.length === 0) return []

    // Fetch builds for all agents
    const agentIds = agents.map(a => a.id)
    const { data: builds, error: buildsError } = await supabase
      .from('agent_builds')
      .select('*')
      .in('agent_id', agentIds)

    if (buildsError) throw buildsError

    // Map builds to agents
    return agents.map(agent => ({
      ...agent,
      builds: builds?.filter(b => b.agent_id === agent.id) || [],
    }))
  }

  async updateAgent(id: string, data: Partial<CreateAgentData>): Promise<AgentWithBuilds> {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const updateData: any = {}

    if (data.name !== undefined) updateData.name = data.name
    if (data.website_url !== undefined) updateData.website_url = data.website_url || null
    if (data.terms_and_condition !== undefined) updateData.terms_and_condition = data.terms_and_condition || null
    if (data.privacy_policy !== undefined) updateData.privacy_policy = data.privacy_policy || null
    if (data.is_offline !== undefined) updateData.is_offline = data.is_offline
    if (data.author !== undefined) updateData.author = data.author
    if (data.access_url !== undefined) updateData.access_url = data.access_url || null
    if (data.data_json_endpoint !== undefined) updateData.data_json_endpoint = data.data_json_endpoint || null

    // Handle logo upload if provided
    if (data.logo) {
      const logoPath = `logos/${user.id}/${Date.now()}_${data.logo.name}`
      const { error: uploadError } = await supabase.storage
        .from('agent-assets')
        .upload(logoPath, data.logo)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('agent-assets')
        .getPublicUrl(logoPath)
      
      updateData.logo_url = publicUrl
    }

    const { error } = await supabase
      .from('agents')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) throw error

    // Handle builds update if provided
    if (data.builds !== undefined) {
      // Delete existing builds
      const { error: deleteError } = await supabase
        .from('agent_builds')
        .delete()
        .eq('agent_id', id)

      if (deleteError) throw deleteError

      // Insert new builds if any
      if (data.builds.length > 0) {
        const buildsToInsert = data.builds.map((build) => ({
          agent_id: id,
          platform: build.platform,
          description: build.description || null,
          how_it_works: build.how_it_works || null,
          access_required: build.access_required || null,
          build_file_url: build.build_file_url && build.build_file_url.trim() ? build.build_file_url : null,
        }))

        const { error: buildsError } = await supabase
          .from('agent_builds')
          .insert(buildsToInsert)

        if (buildsError) throw buildsError
      }
    }

    return this.getAgentById(id)
  }

  async deleteAgent(id: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('User not authenticated')

    const { error } = await supabase
      .from('agents')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) throw error
  }
}

export const agentService = new AgentService()

