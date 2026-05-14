import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export const EducationForm = () => {
  const { control, watch, setValue } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  const isVisible = watch("sectionVisibility.education");

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Education</h2>
        <button
          type="button"
          onClick={() => setValue("sectionVisibility.education", !isVisible)}
          className={cn(
            "flex items-center gap-2 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all",
            isVisible ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-500"
          )}
        >
          {isVisible ? <Eye size={12} /> : <EyeOff size={12} />}
          {isVisible ? "Visible" : "Hidden"}
        </button>
      </div>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.id} className="p-4 border border-slate-200 rounded space-y-4 relative group bg-white shadow-sm">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Education #{index + 1}</h3>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-[10px] text-slate-400 hover:text-red-500 uppercase font-bold tracking-tighter"
              >
                Remove
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input 
                label="School / University" 
                name={`education.${index}.school`} 
                placeholder="Harvard University" 
              />
              <Input 
                label="Degree" 
                name={`education.${index}.degree`} 
                placeholder="Bachelor of Science" 
              />
              <Input 
                label="Field of Study" 
                name={`education.${index}.field`} 
                placeholder="Computer Science" 
              />
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  label="Start Date" 
                  name={`education.${index}.startDate`} 
                  placeholder="2016" 
                />
                <Input 
                  label="End Date" 
                  name={`education.${index}.endDate`} 
                  placeholder="2020" 
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ id: crypto.randomUUID(), school: '', degree: '', field: '', location: '', startDate: '', endDate: '', current: false })}
          className="w-full py-4 border-2 border-dashed border-slate-200 rounded text-slate-400 text-xs font-bold uppercase tracking-widest hover:border-blue-200 hover:text-blue-500 transition-colors"
        >
          + Add Education
        </button>
      </div>
    </motion.div>
  );
};
