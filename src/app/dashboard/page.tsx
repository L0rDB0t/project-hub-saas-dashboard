import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Geist } from 'next/font/google';
import {
  LayoutDashboard,
  FolderKanban,
  Settings,
  CreditCard,
  Sparkles,
  Plus,
  TrendingUp,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  FileText,
  Users,
  Clock,
  Activity,
  Rocket,
  Crown,
  X,
} from 'lucide-react';

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-geist',
});

// Tipos completos de TypeScript para el perfil de Supabase
interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_status: 'active' | 'inactive' | 'trialing' | 'past_due' | null;
  subscription_tier: 'free' | 'pro' | 'enterprise' | null;
  projects_used: number;
  projects_limit: number;
  created_at: string;
  updated_at: string;
}

interface RecentActivity {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  icon: 'project' | 'user' | 'file' | 'settings';
}

async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile;
}

// Datos de actividad reciente simulados (reemplazar con datos reales de la BD)
const getRecentActivity = (): RecentActivity[] => [
  {
    id: '1',
    action: 'Project Created',
    description: 'New project "Marketing Campaign" was created',
    timestamp: '2 hours ago',
    icon: 'project',
  },
  {
    id: '2',
    action: 'Team Member Added',
    description: 'Sarah Johnson joined your team',
    timestamp: '5 hours ago',
    icon: 'user',
  },
  {
    id: '3',
    action: 'Document Uploaded',
    description: 'Annual_Report.pdf was uploaded',
    timestamp: '1 day ago',
    icon: 'file',
  },
  {
    id: '4',
    action: 'Settings Updated',
    description: 'Notification preferences changed',
    timestamp: '2 days ago',
    icon: 'settings',
  },
];

const getActivityIcon = (icon: RecentActivity['icon']) => {
  switch (icon) {
    case 'project':
      return <FolderKanban className="h-4 w-4" />;
    case 'user':
      return <Users className="h-4 w-4" />;
    case 'file':
      return <FileText className="h-4 w-4" />;
    case 'settings':
      return <Settings className="h-4 w-4" />;
  }
};

export default async function DashboardPage() {
  const profile = await getProfile();

  if (!profile) {
    redirect('/login');
  }

  const hasActiveSubscription = profile.subscription_status === 'active';
  const usagePercentage = (profile.projects_used / profile.projects_limit) * 100;
  const isUsageHigh = usagePercentage >= 80;
  const recentActivity = getRecentActivity();

  return (
    <div className={`${geist.variable} font-sans`}>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Background Effects */}
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />
        </div>

        {/* Upgrade Banner - Solo si no tiene suscripción activa */}
        {!hasActiveSubscription && (
          <div className="relative z-50 border-b border-violet-500/20 bg-gradient-to-r from-violet-600/90 via-fuchsia-600/90 to-violet-600/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
              <div className="flex items-center gap-3">
                <Crown className="h-5 w-5 text-yellow-300" />
                <p className="text-sm font-medium text-white">
                  Upgrade to Pro and unlock unlimited projects, advanced analytics, and priority support
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/upgrade"
                  className="rounded-lg bg-white px-4 py-1.5 text-sm font-semibold text-violet-600 transition-all hover:bg-white/90"
                >
                  Upgrade Now
                </a>
                <button className="rounded-lg p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sidebar Colapsable */}
        <aside className="group fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-800/50 bg-slate-950/80 backdrop-blur-2xl transition-all duration-300 hover:w-64">
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center justify-between border-b border-slate-800/50 px-5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/20">
                  <Sparkles className="h-5 w-5 text-white" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                </div>
                <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                  ProjectHub
                </span>
              </div>
              <button className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800/50 hover:text-white">
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-5">
              <a
                href="/dashboard"
                className="group/nav relative flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/5 transition-all before:absolute before:inset-0 before:border before:border-violet-500/20 before:rounded-xl hover:shadow-violet-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 opacity-0 transition-opacity group-hover/nav:opacity-100" />
                <LayoutDashboard className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Dashboard</span>
                <div className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-violet-400 to-fuchsia-400" />
              </a>
              <a
                href="/projects"
                className="group/nav flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition-all hover:bg-slate-800/30 hover:text-white"
              >
                <FolderKanban className="h-4 w-4 transition-transform group-hover/nav:scale-110" />
                <span>Projects</span>
              </a>
              <a
                href="/team"
                className="group/nav flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition-all hover:bg-slate-800/30 hover:text-white"
              >
                <Users className="h-4 w-4 transition-transform group-hover/nav:scale-110" />
                <span>Team</span>
              </a>
              <a
                href="/settings"
                className="group/nav flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition-all hover:bg-slate-800/30 hover:text-white"
              >
                <Settings className="h-4 w-4 transition-transform group-hover/nav:scale-110" />
                <span>Settings</span>
              </a>
            </nav>

            {/* User Profile */}
            <div className="border-t border-slate-800/50 p-4">
              <div className="flex items-center gap-3 rounded-xl bg-slate-800/30 p-3 transition-all hover:bg-slate-800/50">
                <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white ring-2 ring-violet-500/20">
                  {profile.full_name?.[0]?.toUpperCase() || profile.email[0].toUpperCase()}
                  <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-400" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-semibold text-white">
                    {profile.full_name || 'User'}
                  </p>
                  <p className="truncate text-xs text-slate-400">{profile.email}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="relative ml-64 min-h-screen">
          <div className="px-8 py-8">
            {/* Header */}
            <div className="mb-10">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="mb-2 bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
                    Welcome back, {profile.full_name?.split(' ')[0] || 'there'}
                  </h1>
                  <p className="flex items-center gap-2 text-lg text-slate-400">
                    <Clock className="h-4 w-4" />
                    Here's what's happening with your projects today
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Activity className="h-4 w-4" />
                  Last updated: Just now
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                Quick Actions
              </h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <button className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-slate-900/30 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-violet-500/30 hover:bg-slate-900/50 hover:shadow-2xl hover:shadow-violet-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 ring-1 ring-violet-500/20 transition-all group-hover:scale-110 group-hover:bg-violet-500/20">
                      <Plus className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-white">New Project</p>
                  </div>
                </button>
                <button className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-slate-900/30 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-fuchsia-500/30 hover:bg-slate-900/50 hover:shadow-2xl hover:shadow-fuchsia-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-fuchsia-500/10 text-fuchsia-400 ring-1 ring-fuchsia-500/20 transition-all group-hover:scale-110 group-hover:bg-fuchsia-500/20">
                      <Users className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-white">Invite Team</p>
                  </div>
                </button>
                <button className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-slate-900/30 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-blue-500/30 hover:bg-slate-900/50 hover:shadow-2xl hover:shadow-blue-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20 transition-all group-hover:scale-110 group-hover:bg-blue-500/20">
                      <FileText className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-white">Upload File</p>
                  </div>
                </button>
                <button className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-slate-900/30 p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-slate-900/50 hover:shadow-2xl hover:shadow-emerald-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20 transition-all group-hover:scale-110 group-hover:bg-emerald-500/20">
                      <Rocket className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-white">Deploy</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Stats Grid con Glassmorphism Avanzado */}
            <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Subscription Status Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-6 backdrop-blur-2xl transition-all hover:-translate-y-2 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/20">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 blur-3xl" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 ring-1 ring-violet-500/30 transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-violet-500/20">
                      <CreditCard className="h-7 w-7 text-violet-400" />
                    </div>
                    {hasActiveSubscription ? (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 ring-1 ring-emerald-500/30">
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      </div>
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/50 ring-1 ring-slate-700/50">
                        <XCircle className="h-5 w-5 text-slate-500" />
                      </div>
                    )}
                  </div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Subscription Status
                  </h3>
                  <p className="mb-1 text-3xl font-bold text-white">
                    {hasActiveSubscription ? 'Active' : 'Inactive'}
                  </p>
                  {hasActiveSubscription && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300 ring-1 ring-violet-500/20">
                      <Crown className="h-3 w-3" />
                      {profile.subscription_tier || 'Pro'} Plan
                    </p>
                  )}
                </div>
              </div>

              {/* Projects Used Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-6 backdrop-blur-2xl transition-all hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 blur-3xl" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                <div className="relative">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 ring-1 ring-blue-500/30 transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                    <FolderKanban className="h-7 w-7 text-blue-400" />
                  </div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Active Projects
                  </h3>
                  <p className="mb-1 text-3xl font-bold text-white">
                    {profile.projects_used}
                    <span className="text-lg text-slate-500"> / {profile.projects_limit}</span>
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    {profile.projects_limit - profile.projects_used} remaining
                  </p>
                </div>
              </div>

              {/* Growth Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-6 backdrop-blur-2xl transition-all hover:-translate-y-2 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/20">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-emerald-500/30 to-teal-500/30 blur-3xl" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                <div className="relative">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 ring-1 ring-emerald-500/30 transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-emerald-500/20">
                    <TrendingUp className="h-7 w-7 text-emerald-400" />
                  </div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Monthly Growth
                  </h3>
                  <p className="mb-1 text-3xl font-bold text-white">+24%</p>
                  <p className="mt-2 flex items-center gap-1 text-sm text-emerald-400">
                    <ArrowUpRight className="h-4 w-4" />
                    Trending up
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Usage Section - 2 columnas */}
              <div className="lg:col-span-2">
                <div className="relative overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-6 backdrop-blur-2xl">
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="mb-1 text-xl font-bold text-white">Usage Overview</h2>
                        <p className="text-sm text-slate-400">
                          Track your project usage and limits
                        </p>
                      </div>
                      {hasActiveSubscription ? (
                        <a
                          href="/billing"
                          className="group/btn flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-xl transition-all hover:border-slate-600 hover:bg-slate-800 hover:shadow-lg"
                        >
                          <CreditCard className="h-4 w-4" />
                          Manage Billing
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      ) : (
                        <a
                          href="/upgrade"
                          className="group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/40"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-violet-600 opacity-0 transition-opacity group-hover/btn:opacity-100" />
                          <span className="relative flex items-center gap-2">
                            <Sparkles className="h-4 w-4" />
                            Upgrade to Pro
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </span>
                        </a>
                      )}
                    </div>

                    {/* Progress Bar con animación de pulso si está cerca del límite */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-300">
                          {profile.projects_used} / {profile.projects_limit} projects used
                        </span>
                        <span className={`font-bold ${isUsageHigh ? 'text-amber-400' : 'text-white'}`}>
                          {usagePercentage.toFixed(0)}%
                        </span>
                      </div>
                      <div className="relative h-4 overflow-hidden rounded-full bg-slate-800/50 ring-1 ring-slate-700/50">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            isUsageHigh
                              ? 'animate-pulse bg-gradient-to-r from-amber-500 to-red-500'
                              : 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-500'
                          }`}
                          style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                        </div>
                      </div>
                      {isUsageHigh && (
                        <div className="flex items-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 backdrop-blur-xl">
                          <Zap className="h-5 w-5 text-amber-400" />
                          <p className="text-sm font-medium text-amber-300">
                            You're approaching your project limit. Consider upgrading for unlimited access.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Projects Section - Empty State */}
                <div className="mt-6 relative overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-8 backdrop-blur-2xl">
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                  <div className="relative flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 ring-1 ring-slate-700/50 backdrop-blur-xl">
                      <FolderKanban className="h-12 w-12 text-slate-400" />
                    </div>
                    <h3 className="mb-3 text-2xl font-bold text-white">No projects yet</h3>
                    <p className="mb-8 max-w-md text-slate-400">
                      Get started by creating your first project. Organize your work and collaborate
                      with your team in one centralized workspace.
                    </p>
                    <button className="group/create relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/40">
                      <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-violet-600 opacity-0 transition-opacity group-hover/create:opacity-100" />
                      <span className="relative z-10 flex items-center gap-2">
                        <Plus className="h-5 w-5" />
                        Create Your First Project
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Activity - 1 columna */}
              <div className="lg:col-span-1">
                <div className="relative h-full overflow-hidden rounded-2xl border border-slate-800/50 bg-gradient-to-br from-slate-900/40 to-slate-900/20 p-6 backdrop-blur-2xl">
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
                  <div className="relative">
                    <h2 className="mb-6 text-xl font-bold text-white">Recent Activity</h2>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div
                          key={activity.id}
                          className="group relative flex gap-4 rounded-xl p-3 transition-all hover:bg-slate-800/30"
                          style={{
                            animation: `slideIn 0.4s ease-out ${index * 0.1}s backwards`,
                          }}
                        >
                          <div className="relative">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/50 text-slate-400 ring-1 ring-slate-700/50 transition-all group-hover:scale-110 group-hover:bg-violet-500/10 group-hover:text-violet-400 group-hover:ring-violet-500/20">
                              {getActivityIcon(activity.icon)}
                            </div>
                            {index < recentActivity.length - 1 && (
                              <div className="absolute left-1/2 top-12 h-8 w-px -translate-x-1/2 bg-gradient-to-b from-slate-700/50 to-transparent" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="mb-1 text-sm font-semibold text-white">
                              {activity.action}
                            </p>
                            <p className="mb-2 text-xs text-slate-400">{activity.description}</p>
                            <p className="flex items-center gap-1 text-xs text-slate-500">
                              <Clock className="h-3 w-3" />
                              {activity.timestamp}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style jsx global>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
}