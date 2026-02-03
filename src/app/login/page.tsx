'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';
import { Cpu, Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (authError) throw authError;
        router.push('/dashboard');
        router.refresh();
      } else {
        const { error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (authError) throw authError;
        alert('Check your email to confirm your account!');
        setIsLogin(true);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans">
      {/* Grid Background sutil */}
      <div className="fixed inset-0 z-0" 
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} 
      />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="mb-12 text-center">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded border-[0.5px] border-white/20 bg-zinc-900">
              <Cpu className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase">SYSTEM</span>
          </Link>
        </div>

        <div className="rounded-xl border-[0.5px] border-white/10 bg-zinc-900/50 p-8 backdrop-blur-md shadow-2xl">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              {isLogin ? 'Auth_Initialize' : 'Create_Identity'}
            </h2>
            <p className="text-zinc-500 text-xs font-mono mt-2">
              {isLogin ? 'READY_FOR_HANDSHAKE' : 'ESTABLISHING_NEW_NODE'}
            </p>
          </div>

          {error && (
            <div className="mb-6 border-[0.5px] border-red-500/50 bg-red-500/5 px-4 py-3 text-[10px] font-mono text-red-400 uppercase tracking-widest">
              Error: {error}
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="mb-2 block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border-[0.5px] border-white/10 bg-black py-3 pl-10 pr-4 text-sm text-white focus:border-white/40 focus:outline-none transition-colors"
                    placeholder="OPERATOR_NAME"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-[0.5px] border-white/10 bg-black py-3 pl-10 pr-4 text-sm text-white focus:border-white/40 focus:outline-none transition-colors"
                  placeholder="ID@CORE.SYSTEM"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-[0.5px] border-white/10 bg-black py-3 pl-10 pr-4 text-sm text-white focus:border-white/40 focus:outline-none transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white py-3 text-xs font-black uppercase tracking-[0.2em] text-black transition-all hover:bg-zinc-200 disabled:opacity-50"
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? 'Processing...' : (isLogin ? 'Execute_Login' : 'Register_System')}
                {!isLoading && <ArrowRight className="h-4 w-4" />}
              </span>
            </button>
          </form>

          <div className="mt-8 border-t-[0.5px] border-white/10 pt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
            >
              {isLogin ? "Need access? Request_Sign_Up" : 'Identity exists? Return_to_Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}