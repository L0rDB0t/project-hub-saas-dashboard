import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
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
  Users,
  Bell,
  LogOut,
  Clock,
  FileText,
  Rocket,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

// --- Interfaces ---
interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_status: 'active' | 'inactive' | 'trialing' | 'past_due' | null;
  subscription_tier: 'free' | 'pro' | 'enterprise' | null;
  projects_used: number;
  projects_limit: number;
}

interface RecentActivity {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  icon: 'project' | 'user' | 'file' | 'settings';
}

// --- Helpers de Servidor ---
async function getProfile(supabase: any): Promise<Profile | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile;
}

const getRecentActivity = (): RecentActivity[] => [
  { id: '1', action: 'Project Created', description: 'New project "Marketing" created', timestamp: '2 hours ago', icon: 'project' },
  { id: '2', action: 'Team Member Added', description: 'Sarah Johnson joined', timestamp: '5 hours ago', icon: 'user' },
  { id: '3', action: 'Document Uploaded', description: 'Annual_Report.pdf uploaded', timestamp: '1 day ago', icon: 'file' },
];

// --- Componentes Internos ---
const ActivityIcon = ({ type }: { type: RecentActivity['icon'] }) => {
  const icons = {
    project: <FolderKanban className="h-4 w-4" />,
    user: <Users className="h-4 w-4" />,
    file: <FileText className="h-4 w-4" />,
    settings: <Settings className="h-4 w-4" />,
  };
  return icons[type];
};

const NavItem = ({ href, icon: Icon, label, active = false }: any) => (
  <Link
    href={href}
    className={`group relative flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
      active 
        ? 'bg-white/5 text-white shadow-lg' 
        : 'text-slate-400 hover:bg-white/5 hover:text-white'
    }`}
  >
    {active && (
        <>
            <div className="absolute inset-0 rounded-xl border border-violet-500/20 bg-violet-500/5" />
            <div className="absolute right-0 top-1/4 h-1/2 w-1 rounded-l-full bg-violet-500" />
        </>
    )}
    <Icon className={`relative z-10 h-5 w-5 ${active ? 'text-violet-400' : ''}`} />
    <span className="relative z-10">{label}</span>
  </Link>
);

// --- Componente Principal ---
export default async function DashboardPage() {
  const supabase = await createClient();
  const profile = await getProfile(supabase);

  if (!profile) redirect('/login');

  const usagePercentage = (profile.projects_used / profile.projects_limit) * 100;
  const isUsageHigh = usagePercentage >= 80;
  const activities = getRecentActivity();

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-[10%] -top-[10%] h-[40%] w-[40%] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-[10%] top-[20%] h-[40%] w-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-white/5 bg-slate-950/50 backdrop-blur-xl">
        <div className="flex h-20 items-center gap-3 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">ProjectHub</span>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4">
          <NavItem href="/dashboard" icon={LayoutDashboard} label="Dashboard" active />
          <NavItem href="/projects" icon={FolderKanban} label="Projects" />
          <NavItem href="/team" icon={Users} label="Team" />
          <NavItem href="/settings" icon={Settings} label="Settings" />
        </nav>

        <div className="border-t border-white/5 p-4">
          <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-white">
                {profile.full_name?.[0] || profile.email[0].toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{profile.full_name || 'User'}</p>
                <p className="truncate text-xs text-slate-500">{profile.email}</p>
              </div>
            </div>
            <form action="/auth/signout" method="post">
              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800/50 py-2.5 text-xs font-medium hover:bg-red-500/10 hover:text-red-400 transition-all">
                <LogOut className="h-3.5 w-3.5" />
                Cerrar Sesión
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative ml-72 flex-1 p-8">
        {/* Header */}
        <header className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Hola, {profile.full_name?.split(' ')[0] || 'Usuario'} 👋
            </h1>
            <p className="text-slate-400 flex items-center gap-2 mt-1">
              <Clock className="h-4 w-4" /> Resumen de tu espacio de trabajo
            </p>
          </div>
          <button className="relative rounded-xl border border-white/10 bg-white/5 p-2.5 hover:bg-white/10 transition-all">
            <Bell className="h-5 w-5 text-slate-400" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-violet-500" />
          </button>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Columna Izquierda (Stats y Progreso) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: 'New Project', icon: Plus, color: 'text-violet-400', bg: 'bg-violet-400/10' },
                { label: 'Invite Team', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                { label: 'Upload File', icon: FileText, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                { label: 'Deploy', icon: Rocket, color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10' },
              ].map((action) => (
                <button key={action.label} className="flex flex-col items-center rounded-2xl border border-white/5 bg-white/5 p-4 hover:bg-white/10 transition-all group">
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${action.bg} ${action.color} group-hover:scale-110 transition-transform`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium">{action.label}</span>
                </button>
              ))}
            </section>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Card Suscripción */}
               <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400">
                    <CreditCard className="h-6 w-6" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${profile.subscription_status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'}`}>
                    {profile.subscription_status || 'Inactive'}
                  </span>
                </div>
                <p className="text-slate-400 text-sm font-medium">Plan Actual</p>
                <h3 className="text-2xl font-bold text-white capitalize">{profile.subscription_tier || 'Free'}</h3>
              </div>

              {/* Card Uso */}
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                    <FolderKanban className="h-6 w-6" />
                  </div>
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                </div>
                <p className="text-slate-400 text-sm font-medium">Proyectos en Uso</p>
                <h3 className="text-2xl font-bold text-white">
                  {profile.projects_used} <span className="text-slate-500 text-lg">/ {profile.projects_limit}</span>
                </h3>
              </div>
            </div>

            {/* Progress Bar Section */}
            <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Límite de Capacidad</h3>
                  <p className="text-sm text-slate-400">Basado en tu plan actual</p>
                </div>
                <Link href="/billing" className="text-sm font-semibold text-violet-400 hover:text-violet-300">
                  Mejorar Plan →
                </Link>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{profile.projects_used} de {profile.projects_limit} Proyectos</span>
                  <span className={isUsageHigh ? 'text-orange-400 font-bold' : 'text-white'}>{usagePercentage.toFixed(0)}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden ring-1 ring-white/5">
                  <div 
                    className={`h-full transition-all duration-1000 ${isUsageHigh ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-violet-600 to-fuchsia-600'}`}
                    style={{ width: `${usagePercentage}%` }}
                  />
                </div>
                {isUsageHigh && (
                  <div className="flex items-center gap-3 rounded-xl bg-orange-500/10 p-4 border border-orange-500/20 text-orange-200 text-sm">
                    <Zap className="h-4 w-4 shrink-0" />
                    Estás cerca del límite. Sube a Pro para proyectos ilimitados.
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar de Actividad */}
          <div className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-white mb-6">Actividad Reciente</h3>
              <div className="space-y-6">
                {activities.map((item, idx) => (
                  <div key={item.id} className="relative flex gap-4">
                    {idx !== activities.length - 1 && (
                      <div className="absolute left-5 top-10 h-full w-px bg-slate-800" />
                    )}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-white/5 text-slate-400">
                      <ActivityIcon type={item.icon} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.action}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                      <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {item.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-700 p-6 text-white shadow-xl shadow-violet-500/10">
              <Sparkles className="h-8 w-8 mb-4" />
              <h4 className="font-bold text-lg leading-tight">Desbloquea el poder de la IA</h4>
              <p className="text-white/80 text-xs mt-2 mb-4">Optimiza tus flujos de trabajo con nuestras nuevas herramientas automáticas.</p>
              <button className="w-full rounded-xl bg-white py-2 text-sm font-bold text-violet-600 hover:bg-slate-100 transition-colors">
                Probar Gratis
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}