import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { User, Briefcase, GraduationCap, Award, FileText, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export const STEPS = [
  { label: 'Personal', icon: User },
  { label: 'Summary', icon: FileText },
  { label: 'Experience', icon: Briefcase },
  { label: 'Education', icon: GraduationCap },
  { label: 'Skills', icon: Award },
];

export const FormStepper = () => {
  const { currentStep, setStep } = useResumeStore();

  return (
    <div className="flex flex-col gap-1 pr-4">
      {STEPS.map((step, index) => {
        const Icon = step.icon;
        const isActive = currentStep === index;
        const isCompleted = currentStep > index;

        return (
          <button
            key={index}
            onClick={() => setStep(index)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all group",
              isActive 
                ? "bg-white shadow-md border border-slate-200 text-blue-600" 
                : "text-slate-500 hover:bg-slate-100/50"
            )}
          >
            <div className={cn(
              "flex items-center justify-center w-8 h-8 rounded-full transition-colors",
              isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200",
              isCompleted && "bg-green-100 text-green-600"
            )}>
              {isCompleted ? <CheckCircle2 size={18} /> : <Icon size={18} />}
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-sm font-semibold",
                isActive ? "text-blue-600" : "text-slate-600"
              )}>
                {step.label}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">
                Step {index + 1}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
