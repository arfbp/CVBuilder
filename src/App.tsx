import { useState, useEffect } from 'react';
import { Editor } from './components/Editor';
import { useResumeStore } from './store/useResumeStore';
import { Plus, ListFilter, FileText, LayoutDashboard, LogOut, User } from 'lucide-react';
import { Button } from './components/ui/Button';
import { initialResumeData } from './types/resume';
import { supabase } from './lib/supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';

export default function App() {
  const { id, setResume, reset } = useResumeStore();
  const [view, setView] = useState<'dashboard' | 'editor'>('dashboard');
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [resumes, setResumes] = useState<any[]>([]);

  useEffect(() => {
    if (!supabase) return;

    // Listen for auth changes - this is the most reliable way to sync session
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Supabase Auth Event:', event, session?.user?.email);
      setUser(session?.user ?? null);
    });

    // Check for existing session immediately
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUser(session.user);
      }
    });

    // Handle cross-tab or popup auth sync
    const handleSync = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUser(session.user);
      }
    };

    // If this window was opened as a popup and we have a session, notify the opener and close
    const checkPopupCallback = async () => {
      if (window.opener && (window.location.hash || window.location.search.includes('code='))) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          window.opener.postMessage({ type: 'SUPABASE_AUTH_SUCCESS' }, window.location.origin);
          setTimeout(() => window.close(), 1000);
        }
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SUPABASE_AUTH_SUCCESS') {
        handleSync();
      }
    };

    checkPopupCallback();
    window.addEventListener('focus', handleSync);
    window.addEventListener('storage', handleSync);
    window.addEventListener('message', handleMessage);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener('focus', handleSync);
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleSignIn = async () => {
    if (!supabase) return;
    
    // Use skipBrowserRedirect to get the URL and open it in a popup
    // This bypasses the Google 403 "disallowed_useragent" error in iframes
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        skipBrowserRedirect: true,
        queryParams: {
          access_type: 'offline',
          prompt: 'select_account',
        },
      },
    });
    
    if (error) {
      alert("Error signing in: " + error.message);
      return;
    }

    if (data?.url) {
      // Open the URL in a popup
      window.open(data.url, '_blank', 'width=600,height=700');
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleCreateNew = () => {
    reset();
    const newId = 'temp-id-' + Date.now();
    setResume(newId, 'My New Resume', initialResumeData);
    // For demo, we add it to local state since we don't have real backend connectivity yet
    setResumes(prev => [...prev, { id: newId, title: 'My New Resume', updated_at: new Date().toISOString(), data: initialResumeData }]);
    setView('editor');
  };

  const handleDelete = (resumeId: string) => {
     setResumes(prev => prev.filter(r => r.id !== resumeId));
     if (id === resumeId) reset();
  };

  const handleDuplicate = (resume: any) => {
    const newId = 'dup-' + Date.now();
    setResumes(prev => [...prev, { ...resume, id: newId, title: `${resume.title} (Copy)`, updated_at: new Date().toISOString() }]);
  };

  const handleEdit = (resume: any) => {
    setResume(resume.id, resume.title, resume.data || initialResumeData);
    setView('editor');
  };

  if (view === 'editor' && id) {
    return <Editor onBack={() => setView('dashboard')} user={user} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none antialiased">
      <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">A</div>
           <h1 className="text-lg font-bold tracking-tight text-slate-800">StableATS Builder</h1>
        </div>
        <div className="flex items-center gap-4">
           {user ? (
             <>
               <div className="flex items-center gap-2">
                 {user.user_metadata.avatar_url ? (
                   <img src={user.user_metadata.avatar_url} alt="User" className="w-6 h-6 rounded-full border border-slate-200" referrerPolicy="no-referrer" />
                 ) : (
                   <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                     <User size={14} />
                   </div>
                 )}
                 <span className="text-xs font-medium text-slate-600 hidden sm:inline">{user.user_metadata.full_name || user.email}</span>
               </div>
               <Button variant="ghost" size="sm" onClick={handleSignOut} className="flex items-center gap-2">
                 <LogOut size={14} />
                 <span className="hidden sm:inline">Sign Out</span>
               </Button>
             </>
           ) : (
             <Button variant="secondary" size="sm" onClick={handleSignIn}>Sign In with Google</Button>
           )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-12">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-1">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Workspace</h2>
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Active Resumes</h3>
          </div>
          <Button onClick={handleCreateNew} size="md" variant="primary">
            + New Resume
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Create New Card */}
          <button 
            onClick={handleCreateNew}
            className="group aspect-[3/4] border-2 border-dashed border-slate-200 rounded flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50/30 transition-all"
          >
            <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
              <Plus size={24} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-blue-600">Initialize Canvas</span>
          </button>

          {/* Resume Cards */}
          {resumes.map(resume => (
            <div key={resume.id} className="aspect-[3/4] bg-white border border-slate-200 hover:border-blue-200 rounded p-5 flex flex-col group hover:shadow-xl transition-all relative">
              <div className="flex-1 bg-slate-50 rounded border border-slate-100 mb-4 flex items-center justify-center overflow-hidden">
                 <FileText size={48} className="text-slate-200" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-800 text-sm line-clamp-1 truncate">{resume.title}</h3>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-300">
                  {new Date(resume.updated_at).toLocaleDateString()}
                </p>
              </div>
              <div className="mt-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Button onClick={() => handleEdit(resume)} variant="outline" className="flex-1 !py-1 !px-2 text-[9px]">Edit</Button>
                 <Button onClick={() => handleDuplicate(resume)} variant="outline" className="!py-1 !px-2 text-[9px]">Copy</Button>
                 <Button onClick={() => handleDelete(resume.id)} variant="danger" className="!py-1 !px-2 text-[9px]">
                   Del
                 </Button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="h-10 bg-slate-900 text-slate-600 text-[9px] uppercase tracking-widest flex items-center justify-center gap-6 shrink-0 font-bold">
        <span>Geometric Balanced UI v2.0.4</span>
        <span className="w-0.5 h-0.5 bg-slate-700 rounded-full"></span>
        <span>Stable Build</span>
      </footer>
    </div>
  );
}
