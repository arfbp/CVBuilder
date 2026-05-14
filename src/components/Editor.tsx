import React, { useState, useEffect, useMemo } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useResumeStore } from '../store/useResumeStore';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { SummaryForm } from './forms/SummaryForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { ProjectsForm } from './forms/ProjectsForm';
import { CertificationsForm } from './forms/CertificationsForm';
import { AchievementsForm } from './forms/AchievementsForm';
import { ResumePreview } from './preview/ResumePreview';
import { useAutosave } from '../hooks/useAutosave';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Eye, Edit3, ArrowLeft, ZoomIn, ZoomOut, Maximize2, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

export const Editor = ({ onBack, user: propUser }: { onBack?: () => void; user?: any }) => {
  const { id, data, currentStep, setStep, updatePreviewData, updateData, isSaving, reset } = useResumeStore();
  const [showPreview, setShowPreview] = useState(false);
  const [previewScale, setPreviewScale] = useState(window.innerWidth < 1024 ? 1.05 : 1);
  const [isAutoFit, setIsAutoFit] = useState(window.innerWidth >= 1024);
  const [user, setUser] = useState<any>(propUser || null);
  const previewParentRef = React.useRef<HTMLElement>(null);

  useEffect(() => {
    setUser(propUser);
  }, [propUser]);

  useEffect(() => {
    const updateScale = () => {
      if (previewParentRef.current && isAutoFit) {
        const parentWidth = previewParentRef.current.offsetWidth;
        const padding = window.innerWidth < 640 ? 16 : 64; // p-2 or p-8
        const availableWidth = parentWidth - padding;
        const a4Width = 794; // Roughly 8.27in at 96dpi
        
        const scale = availableWidth / a4Width;
        setPreviewScale(Math.min(1, scale));
      }
    };

    updateScale();
    const observer = new ResizeObserver(() => {
      if (isAutoFit) updateScale();
    });
    if (previewParentRef.current) observer.observe(previewParentRef.current);

    return () => observer.disconnect();
  }, [showPreview, isAutoFit]);

  const methods = useForm({
    defaultValues: data,
    mode: 'onChange',
  });

  const { watch } = methods;
  const formData = watch();

  // Debounced preview update
  useEffect(() => {
    const timer = setTimeout(() => {
      updatePreviewData(formData);
      updateData(formData); 
    }, 400);
    return () => clearTimeout(timer);
  }, [formData, updatePreviewData, updateData]);

  // Hook up autosave
  useAutosave(formData);

  const STEPS = [
    { title: 'Personal', component: PersonalInfoForm },
    { title: 'Summary', component: SummaryForm },
    { title: 'Experience', component: ExperienceForm },
    { title: 'Education', component: EducationForm },
    { title: 'Projects', component: ProjectsForm },
    { title: 'Certs', component: CertificationsForm },
    { title: 'Awards', component: AchievementsForm },
    { title: 'Skills', component: SkillsForm },
  ];

  const CurrentForm = useMemo(() => {
    return STEPS[currentStep]?.component || PersonalInfoForm;
  }, [currentStep]);

  const handlePrint = async () => {
    if (!supabase) {
      window.print();
      return;
    }

    if (!user) {
      const confirmLogin = window.confirm("You need to sign in with Google to export your resume as PDF. Sign in now?");
      if (confirmLogin) {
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
        } else if (data?.url) {
          window.open(data.url, '_blank', 'width=600,height=700');
        }
      }
      return;
    }

    window.print();
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden select-none font-sans">
      {/* Editor Header */}
      <header className="h-14 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shrink-0 z-30 no-print">
        <div className="flex items-center gap-2 md:gap-3">
          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden !p-2" 
            onClick={() => {
              if (showPreview) setShowPreview(false);
              else if (onBack) onBack();
            }}
          >
            <ArrowLeft size={18} />
          </Button>
          <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm md:text-base">A</div>
          <h1 className="text-sm md:text-lg font-bold tracking-tight text-slate-800 hidden sm:block">StableATS</h1>
          <h1 className="text-sm font-bold tracking-tight text-slate-800 sm:hidden">ATS</h1>
          <span className="hidden lg:inline-block ml-4 px-2.5 py-0.5 bg-slate-100 text-slate-500 text-[10px] uppercase tracking-wider font-semibold rounded">V2.0.4</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-6">
          {user ? (
            <div className="hidden md:flex items-center gap-2">
               {user.user_metadata.avatar_url ? (
                 <img src={user.user_metadata.avatar_url} alt="Profile" className="w-6 h-6 rounded-full border border-slate-200" referrerPolicy="no-referrer" />
               ) : (
                 <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                   <User size={14} />
                 </div>
               )}
            </div>
          ) : (
            <Button variant="ghost" size="sm" className="hidden lg:flex" onClick={async () => {
              const { data, error } = await supabase?.auth.signInWithOAuth({ 
                provider: 'google',
                options: { 
                  redirectTo: window.location.origin,
                  skipBrowserRedirect: true 
                }
              }) || { data: null, error: null };
              
              if (error) {
                alert("Error: " + error.message);
              } else if (data?.url) {
                window.open(data.url, '_blank', 'width=600,height=700');
              }
            }}>
              Sign In
            </Button>
          )}

          <div className="hidden md:flex items-center gap-2">
            <div className={cn("w-1.5 h-1.5 rounded-full", isSaving ? "bg-amber-400 animate-pulse" : "bg-emerald-500")}></div>
            <span className="text-[10px] md:text-xs text-slate-400 font-medium">
              {isSaving ? "Saving..." : "Saved"}
            </span>
          </div>

          <Button 
            variant="secondary" 
            size="sm" 
            className="lg:hidden flex items-center gap-2"
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? <Edit3 size={16} /> : <Eye size={16} />}
            <span className="hidden sm:inline">{showPreview ? "Edit Content" : "View Preview"}</span>
          </Button>

          <Button variant="primary" size="sm" onClick={handlePrint} className="hidden sm:flex">
            Export PDF
          </Button>
          <Button variant="primary" size="sm" onClick={handlePrint} className="sm:hidden !p-2">
            PDF
          </Button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden relative">
        {/* Left Side: Wizard */}
        <aside className={cn(
          "w-full lg:w-[440px] flex flex-col border-r border-slate-200 bg-white shrink-0 transition-all duration-300 no-print",
          showPreview ? "hidden lg:flex" : "flex"
        )}>
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Editor</h2>
              <span className="text-xs text-blue-600 font-medium italic">Step {currentStep + 1} of {STEPS.length}</span>
            </div>
            <div className="flex gap-1 h-1">
              {STEPS.map((_, i) => (
                <div key={i} className={cn("flex-1 rounded-full transition-colors", i <= currentStep ? "bg-blue-600" : "bg-slate-200")} />
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
            <div className="min-h-[500px]">
              <FormProvider {...methods}>
                <form className="space-y-6">
                  <AnimatePresence mode="wait">
                    <CurrentForm key={currentStep} />
                  </AnimatePresence>
                </form>
              </FormProvider>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="p-6 border-t border-slate-100 flex gap-3 bg-white">
            <Button 
              className="flex-1"
              variant="outline" 
              onClick={() => setStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button 
              className="flex-1"
              variant="secondary"
              onClick={() => setStep(Math.min(STEPS.length - 1, currentStep + 1))}
              disabled={currentStep === STEPS.length - 1}
            >
              {currentStep === STEPS.length - 1 ? 'Finish' : 'Continue'}
            </Button>
          </div>
        </aside>

        {/* Right Side: Preview */}
        <section 
          ref={previewParentRef}
          className={cn(
            "flex-1 bg-slate-200 p-4 md:p-8 flex justify-center items-start overflow-y-auto print:p-0 print:bg-white print:overflow-visible transition-all duration-300 relative",
            showPreview ? "flex" : "hidden lg:flex"
          )}
        >
          {/* Zoom Controls */}
          <div className="fixed bottom-14 lg:bottom-12 right-6 flex items-center bg-white border border-slate-200 rounded-full shadow-lg p-1 gap-1 z-50 no-print">
            <button 
              onClick={() => { setIsAutoFit(false); setPreviewScale(prev => Math.max(0.1, prev - 0.1)); }}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-[10px] font-bold text-slate-400 w-10 text-center uppercase">
              {Math.round(previewScale * 100)}%
            </span>
            <button 
              onClick={() => { setIsAutoFit(false); setPreviewScale(prev => Math.min(2, prev + 0.1)); }}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"
              title="Zoom In"
            >
              <ZoomIn size={16} />
            </button>
            <div className="w-px h-4 bg-slate-100 mx-1" />
            <button 
              onClick={() => { setIsAutoFit(true); }}
              className={cn(
                "p-2 rounded-full transition-colors",
                isAutoFit ? "bg-blue-50 text-blue-600" : "hover:bg-slate-100 text-slate-600"
              )}
              title="Fit to Screen"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          <div 
            id="resume-preview"
            className="preview-container print:shadow-none bg-white origin-top transition-transform duration-300 shadow-2xl"
            style={{ transform: `scale(${previewScale})` }}
          >
             <ResumePreview />
          </div>
        </section>
      </main>

      <footer className="h-10 bg-slate-900 text-slate-500 text-[9px] uppercase tracking-widest flex items-center justify-center gap-6 shrink-0 font-bold no-print">
        <span>Stable Engine v2.0.4</span>
        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
        <span>No Input Lag Guarantee</span>
        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
        <span>A4 Compliant Layout</span>
      </footer>
    </div>
  );
};
