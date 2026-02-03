import Link from 'next/link';
import { Cpu, Database, Lock, ArrowRight, Sparkle, Server, Zap, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Grid background pattern - muy sutil */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
            maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)'
          }}
        />
      </div>

      {/* Líneas de conexión sutiles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-20">
        <div className="absolute left-1/4 top-0 h-full w-[0.5px] bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute right-1/4 top-0 h-full w-[0.5px] bg-gradient-to-b from-transparent via-white to-transparent" />
      </div>

      <main className="relative">
        {/* Header técnico */}
        <div className="border-b-[0.5px] border-white/10 px-10 py-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md ring-[0.5px] ring-white/10">
                <Cpu className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">SYSTEM</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Link href="/docs" className="text-sm text-zinc-400 transition-colors duration-200 hover:text-white">
                Docs
              </Link>
              <Link href="/pricing" className="text-sm text-zinc-400 transition-colors duration-200 hover:text-white">
                Pricing
              </Link>
              <Link 
                href="/login" 
                className="rounded-lg border-[0.5px] border-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-white/30"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="mx-auto max-w-6xl px-8 py-32 text-center">
          {/* Badge minimalista */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border-[0.5px] border-white/10 bg-black px-4 py-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-400">VERSION 2.0 LIVE</span>
          </div>

          {/* Título principal - Único gradiente */}
          <h1 className="mb-6 text-6xl font-black tracking-tight text-white md:text-8xl">
            ENGINEERED FOR
            <span className="block bg-gradient-to-r from-blue-200 to-zinc-400 bg-clip-text text-transparent">
              PERFORMANCE
            </span>
          </h1>
          
          {/* Subtítulo técnico */}
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-zinc-400">
            Infrastructure-grade project management built for engineering teams that demand precision, reliability, and speed.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="group relative flex items-center gap-2 overflow-hidden rounded-lg border-[0.5px] border-blue-500/30 bg-gradient-to-r from-blue-900/20 to-violet-900/20 px-8 py-3.5 font-semibold text-white transition-all duration-200 hover:border-blue-500/50"
            >
              <span className="relative z-10">Launch Dashboard</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            
            <Link
              href="/docs"
              className="rounded-lg border-[0.5px] border-white/10 px-8 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-white/30"
            >
              View API Spec
            </Link>
          </div>
        </div>

        {/* Features Grid - Sin fondo, solo bordes */}
        <div className="mx-auto max-w-6xl px-8 pb-32">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">Technical Specifications</h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              Every component engineered for maximum throughput and reliability
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="rounded-xl border-[0.5px] border-white/10 p-6 transition-all duration-200 hover:scale-[1.01] hover:border-white/20">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg ring-[0.5px] ring-white/10">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Real-time Analytics</h3>
              <p className="text-sm text-zinc-400">
                Sub-millisecond latency monitoring with predictive resource allocation
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border-[0.5px] border-white/10 p-6 transition-all duration-200 hover:scale-[1.01] hover:border-white/20">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg ring-[0.5px] ring-white/10">
                <Database className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Distributed Storage</h3>
              <p className="text-sm text-zinc-400">
                Globally replicated database with atomic consistency guarantees
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border-[0.5px] border-white/10 p-6 transition-all duration-200 hover:scale-[1.01] hover:border-white/20">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg ring-[0.5px] ring-white/10">
                <Lock className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">Zero-Trust Security</h3>
              <p className="text-sm text-zinc-400">
                End-to-end encryption with hardware security module integration
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-xl border-[0.5px] border-white/10 p-6 transition-all duration-200 hover:scale-[1.01] hover:border-white/20">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg ring-[0.5px] ring-white/10">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">High Availability</h3>
              <p className="text-sm text-zinc-400">
                99.99% uptime SLA with automated failover across availability zones
              </p>
            </div>
          </div>

          {/* Stats Section - Minimalista */}
          <div className="mt-16 grid gap-8 rounded-xl border-[0.5px] border-white/10 p-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-white">99.99%</div>
              <div className="text-sm text-zinc-400">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-white">12ms</div>
              <div className="text-sm text-zinc-400">P95 Latency</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-white">∞</div>
              <div className="text-sm text-zinc-400">Horizontal Scale</div>
            </div>
          </div>
        </div>

        {/* Footer técnico */}
        <div className="border-t-[0.5px] border-white/10 px-10 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-sm ring-[0.5px] ring-white/10">
                <Cpu className="h-3 w-3 text-white" />
              </div>
              <span className="text-sm font-medium text-white">SYSTEM</span>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-zinc-500 transition-colors duration-200 hover:text-white">
                GitHub
              </a>
              <a href="#" className="text-xs text-zinc-500 transition-colors duration-200 hover:text-white">
                Documentation
              </a>
              <a href="#" className="text-xs text-zinc-500 transition-colors duration-200 hover:text-white">
                Status
              </a>
              <a href="#" className="text-xs text-zinc-500 transition-colors duration-200 hover:text-white">
                Support
              </a>
            </div>
            
            <div className="text-xs text-zinc-600">
              © 2024 SYSTEM v2.0 • Built for engineers
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}