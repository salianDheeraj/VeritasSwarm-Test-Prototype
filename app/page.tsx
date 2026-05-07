import Link from 'next/link';
import { ShieldAlert, Search, Gavel, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 selection:bg-emerald-500/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto border-b border-white/5">
        <div className="font-bold text-xl tracking-tighter flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          VeritasSwarm
        </div>
        <Link href="/dashboard" className="text-sm font-medium hover:text-emerald-400 transition-colors">
          Open App
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto mt-32 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          System v2.0 Online
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
          AI That Questions Itself <br /> Before You Trust It.
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Stop relying on single-model hallucinations. VeritasSwarm deploys a multi-agent debate architecture to research, challenge, and verify answers in real-time.
        </p>

        <Link href="/dashboard" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-lg font-medium transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]">
          Try the Dashboard <ArrowRight size={18} />
        </Link>
      </div>

      {/* 3-Agent Workflow Visual */}
      <div className="max-w-5xl mx-auto mt-32 px-6 grid grid-cols-1 md:grid-cols-3 gap-6 pb-20">
        <FeatureCard 
          icon={<Search className="text-blue-400" />}
          title="1. The Researcher"
          desc="Gathers initial data and formulates a preliminary answer based on retrieved documents."
          borderColor="border-blue-500/20"
          bgGlow="bg-blue-500/5"
        />
        <FeatureCard 
          icon={<ShieldAlert className="text-amber-400" />}
          title="2. The Skeptic"
          desc="Actively hunts for logical fallacies, contradictions, and weak sourcing in the research."
          borderColor="border-amber-500/20"
          bgGlow="bg-amber-500/5"
        />
        <FeatureCard 
          icon={<Gavel className="text-emerald-400" />}
          title="3. The Judge"
          desc="Weighs the debate, verifies facts, and outputs a highly-confident, hallucination-free response."
          borderColor="border-emerald-500/20"
          bgGlow="bg-emerald-500/5"
        />
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, desc, borderColor, bgGlow }: any) {
  return (
    <div className={`p-6 rounded-xl border ${borderColor} ${bgGlow} backdrop-blur-md transition-all hover:bg-white/[0.08]`}>
      <div className="w-10 h-10 rounded-lg bg-gray-900/50 flex items-center justify-center mb-4 border border-white/5">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}