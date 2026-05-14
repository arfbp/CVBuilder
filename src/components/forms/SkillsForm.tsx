import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Plus, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { cn } from '../../lib/utils';

export const SkillsForm = () => {
  const { control, register, watch, setValue } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "skills",
  });

  const [newSkill, setNewSkill] = React.useState('');
  const isVisible = watch("sectionVisibility.skills");

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      e.preventDefault();
      append({ id: crypto.randomUUID(), name: newSkill.trim() });
      setNewSkill('');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-100">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Skills</h2>
        <button
          type="button"
          onClick={() => setValue("sectionVisibility.skills", !isVisible)}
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
        <div className="flex flex-col">
          <label className="label-caps">Add Skill (Enter)</label>
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleAddSkill}
            placeholder="e.g. TypeScript, React, Docker"
            className="px-3 py-2 bg-white border border-slate-200 rounded text-xs transition-all focus:outline-none focus:border-blue-600 focus:ring-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          {fields.map((field, index) => (
            <div 
              key={field.id}
              className="flex items-center justify-between px-3 py-2 bg-white border border-slate-200 rounded text-xs"
            >
              <input 
                type="hidden" 
                {...register(`skills.${index}.name`)} 
              />
              <span className="font-bold text-slate-700">{(field as any).name}</span>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-slate-300 hover:text-red-500 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
