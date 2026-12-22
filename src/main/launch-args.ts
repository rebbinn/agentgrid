import { QUICK_AGENT_IDS, type QuickAgentId } from '@shared/agents'

export const NEW_AGENT_FLAG_PREFIX = '--new-'
export const RESUME_FLAG_PREFIX = '--resume-session='

const SESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export type LaunchIntent = { kind: 'agent'; agentId: QuickAgentId } | { kind: 'resume'; sessionId: string }

export function newAgentArgument(agentId: QuickAgentId): string {
  return `${NEW_AGENT_FLAG_PREFIX}${agentId}`
}

export function resumeArgument(sessionId: string): string {
  return `${RESUME_FLAG_PREFIX}${sessionId}`
}

export function parseLaunchArgs(argv: readonly string[]): LaunchIntent | null {
  for (const argument of argv) {
    const agentId = QUICK_AGENT_IDS.find((id) => argument === newAgentArgument(id))
    if (agentId) return { kind: 'agent', agentId }
    if (argument.startsWith(RESUME_FLAG_PREFIX)) {
      const sessionId = argument.slice(RESUME_FLAG_PREFIX.length)
      if (SESSION_ID.test(sessionId)) return { kind: 'resume', sessionId: sessionId.toLowerCase() }
    }
  }
  return null
}
