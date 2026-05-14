import { useFormContext } from 'react-hook-form';
import { TextArea } from '../ui/TextArea';
import { motion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

export const SummaryForm = () => {
  const { watch, setValue } = useFormContext();
  const isVisible = watch("sectionVisibility.summary");

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Professional Summary</h2>
        <button
          type="button"
          onClick={() => setValue("sectionVisibility.summary", !isVisible)}
          className={cn(
            "flex items-center gap-2 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all",
            isVisible ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-500"
          )}
        >
          {isVisible ? <Eye size={12} /> : <EyeOff size={12} />}
          {isVisible ? "Visible" : "Hidden"}
        </button>
      </div>

      <TextArea 
        label="Summary Content" 
        name="summary" 
        placeholder="Senior Full-Stack Engineer with 8+ years of experience building scalable web applications. Expert in React ecosystems, TypeScript..." 
        className="min-h-[250px]"
      />
    </motion.div>
  );
};
