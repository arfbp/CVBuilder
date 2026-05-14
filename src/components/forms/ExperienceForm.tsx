import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';
import { Plus, Trash2, GripVertical, Eye, EyeOff } from 'lucide-react';
import { motion, Reorder } from 'motion/react';
import { cn } from '../../lib/utils';

export const ExperienceForm = () => {
  const { control, watch, setValue } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experiences",
  });

  const isVisible = watch("sectionVisibility.experiences");

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Experience</h2>
        <button
          type="button"
          onClick={() => setValue("sectionVisibility.experiences", !isVisible)}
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
          <div key={field.id} className="p-4 border border-blue-100 bg-blue-50/20 rounded space-y-4 relative group">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Experience #{index + 1}</h3>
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
                label="Job Title" 
                name={`experiences.${index}.position`} 
                placeholder="Senior Software Engineer" 
              />
              <Input 
                label="Company" 
                name={`experiences.${index}.company`} 
                placeholder="CloudStream Systems" 
              />
              <Input 
                label="Start Date" 
                name={`experiences.${index}.startDate`} 
                placeholder="Mar 2021" 
              />
              <Input 
                label="End Date" 
                name={`experiences.${index}.endDate`} 
                placeholder="Present" 
              />
            </div>
            <TextArea 
              label="Responsibilities" 
              name={`experiences.${index}.description`} 
              placeholder="Described your achievements..." 
              className="h-24"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ id: crypto.randomUUID(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '' })}
          className="w-full py-4 border-2 border-dashed border-slate-200 rounded text-slate-400 text-xs font-bold uppercase tracking-widest hover:border-blue-200 hover:text-blue-500 transition-colors"
        >
          + Add Position
        </button>
      </div>
    </motion.div>
  );
};
