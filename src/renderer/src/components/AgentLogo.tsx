import type { AgentId } from '@shared/agents'
import antigravityLogo from '../assets/antigravity.svg'
import codexLogo from '../assets/codex.svg'
import { ClaudeLogo } from './ClaudeLogo'
import { Icon } from './Icon'

const LOGO_IMAGES: Partial<Record<AgentId, string>> = {
  codex: codexLogo,
  antigravity: antigravityLogo
}

export function AgentLogo({ agentId, size = 16 }: { agentId: AgentId; size?: number }) {
  if (agentId === 'claude') return <ClaudeLogo size={size} />
  const image = LOGO_IMAGES[agentId]
  if (!image) return <Icon name="terminal" size={size} />
  return <img src={image} width={size} height={size} alt="" draggable={false} />
}
