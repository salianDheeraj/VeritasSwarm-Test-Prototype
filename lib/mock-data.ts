export type AgentRole = 'researcher' | 'skeptic' | 'judge';

export interface DebateTurn {
  id: string;
  role: AgentRole;
  content: string;
  timestamp: string;
  confidence?: number;
  sources?: string[];
}

export const mockDebate: DebateTurn[] = [
  {
    id: '1',
    role: 'researcher',
    content: 'Based on recent findings, quantum coherence in biological systems like avian magnetoreception can be maintained for up to 100 microseconds at room temperature.',
    timestamp: '10:41:02 AM',
    confidence: 88,
    sources: ['Nature Physics: Q-Bio 2025', 'Journal of Quantum Biology']
  },
  {
    id: '2',
    role: 'skeptic',
    content: 'Wait. The 100-microsecond claim relies on highly controlled lab conditions using synthetic cryptochrome. In actual biological environments, decoherence occurs in under 10 microseconds due to thermal noise.',
    timestamp: '10:41:05 AM',
    confidence: 92,
    sources: ['Decoherence Limits in Vivo - PhysRev']
  },
  {
    id: '3',
    role: 'judge',
    content: 'Verification complete. The Skeptic is correct regarding in-vivo conditions. The Researcher\'s claim applies only to isolated synthetic models. The final synthesized answer will reflect this distinction to avoid misleading the user.',
    timestamp: '10:41:08 AM',
    confidence: 98,
  }
];