import type { JumpListCategory } from 'electron'
import { findAgent, QUICK_AGENT_IDS } from '@shared/agents'
import type { ClaudeSession } from '@shared/ipc'
import { newAgentArgument, resumeArgument } from './launch-args'

export const JUMP_LIST_SESSION_LIMIT = 8
const TITLE_LIMIT = 60

const RECENT_CATEGORY = 'Son Claude söhbətləri'

function folderName(path: string): string {
  const trimmed = path.replace(/[\\/]+$/, '')
  const parts = trimmed.split(/[\\/]/)
  return parts[parts.length - 1] || trimmed
}

function shorten(text: string): string {
  return text.length > TITLE_LIMIT ? `${text.slice(0, TITLE_LIMIT - 1).trimEnd()}…` : text
}

export function buildJumpList(sessions: readonly ClaudeSession[], executable: string): JumpListCategory[] {
  const categories: JumpListCategory[] = [
    {
      type: 'tasks',
      items: QUICK_AGENT_IDS.map((agentId) => {
        const { label } = findAgent(agentId)
        return {
          type: 'task' as const,
          title: `Yeni ${label}`,
          description: `Yeni CMD-də ${label} işə sal`,
          program: executable,
          args: newAgentArgument(agentId),
          iconPath: executable,
          iconIndex: 0
        }
      })
    }
  ]

  const recent = sessions.slice(0, JUMP_LIST_SESSION_LIMIT)
  if (recent.length > 0) {
    categories.push({
      type: 'custom',
      name: RECENT_CATEGORY,
      items: recent.map((session) => ({
        type: 'task' as const,
        title: shorten(session.title),
        description: folderName(session.cwd),
        program: executable,
        args: resumeArgument(session.id),
        iconPath: executable,
        iconIndex: 0
      }))
    })
  }
  return categories
}
