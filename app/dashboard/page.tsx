import { Search, Send, CheckCircle2, Activity } from 'lucide-react';
import { mockDebate } from '@/lib/mock-data';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-200 flex flex-col font-sans">
      {/* Header */}
      <header className="h-14 border-b border-white/10 flex items-center px-6 bg-white/[0.02] backdrop-blur-md sticky top-0 z-10">
        <div className="font-medium text-sm flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          VeritasSwarm Workspace
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Main Debate Area */}
        <div className="flex-1 flex flex-col relative max-w-4xl border-r border-white/5">
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* User Query */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
              <h2 className="text-sm text-gray-400 mb-1">Target Query</h2>
              <p className="font-medium text-lg text-gray-100">"How long does quantum coherence last in biological systems?"</p>
            </div>

            {/* Agent Debate Feed */}
            <div className="space-y-4 pt-4">
              <div className="text-xs font-mono text-gray-500 flex items-center gap-2 mb-4">
                <Activity size={12} className="animate-pulse" /> Live Swarm Debate
              </div>
              
              {mockDebate.map((turn) => (
                <AgentMessage key={turn.id} turn={turn} />
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-4 bg-[#0a0a0c]">
            <div className="relative flex items-center bg-gray-900 border border-white/10 rounded-xl px-4 py-3 focus-within:border-emerald-500/50 transition-colors shadow-lg">
              <Search className="text-gray-500 mr-3" size={18} />
              <input 
                type="text" 
                placeholder="Ask a complex question..." 
                className="bg-transparent flex-1 outline-none text-sm"
              />
              <button className="bg-white/10 hover:bg-white/20 p-2 rounded-md transition-colors">
                <Send size={16} className="text-gray-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Explainability & Evidence Panel */}
        <aside className="w-80 bg-gray-900/30 overflow-y-auto p-6 hidden lg:block">
          <h3 className="font-medium text-sm text-gray-400 uppercase tracking-wider mb-6 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-500" /> Explainability
          </h3>

          <div className="space-y-6">
            {/* Confidence Score */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="text-sm text-gray-400 mb-2">Final Confidence</div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-emerald-400">98%</span>
                <span className="text-xs text-gray-500 mb-1">High Reliability</span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-emerald-500 h-full w-[98%] shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              </div>
            </div>

            {/* Contradiction Detection */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="text-sm text-gray-400 mb-3">Contradiction Log</div>
              <div className="bg-amber-500/10 border border-amber-500/20 text-amber-200/80 text-xs p-3 rounded-lg leading-relaxed">
                <strong className="text-amber-400 block mb-1">Resolved:</strong>
                Initial claim of "100 microseconds" was adjusted. System corrected environment variable from 'synthetic' to 'in-vivo'.
              </div>
            </div>

            {/* Verified Sources */}
            <div>
              <div className="text-sm text-gray-400 mb-3">Verified Sources</div>
              <ul className="space-y-2">
                {['Decoherence Limits in Vivo (PhysRev)', 'Nature Physics: Q-Bio 2025'].map((src, i) => (
                  <li key={i} className="text-xs bg-gray-800/50 border border-gray-700/50 p-2 rounded-md truncate hover:bg-gray-800 cursor-pointer transition-colors">
                    {src}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

// Sub-component for individual chat messages
function AgentMessage({ turn }: { turn: any }) {
  const roleConfig = {
    researcher: { color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20', label: 'Researcher' },
    skeptic: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', label: 'Skeptic' },
    judge: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', label: 'Judge Verdict' },
  };

  const config = roleConfig[turn.role as keyof typeof roleConfig];

  return (
    <div className={`p-4 rounded-xl border ${config.border} bg-white/[0.02] backdrop-blur-sm`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-md ${config.bg} ${config.color}`}>
          {config.label}
        </div>
        <div className="text-xs text-gray-600 font-mono">{turn.timestamp}</div>
      </div>
      <p className="text-sm leading-relaxed text-gray-300">{turn.content}</p>
      
      {turn.sources && (
        <div className="mt-3 flex gap-2 flex-wrap">
          {turn.sources.map((src: string, idx: number) => (
            <span key={idx} className="text-[10px] px-2 py-1 rounded bg-gray-800/80 text-gray-400 border border-gray-700">
              {src}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}