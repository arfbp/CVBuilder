import React, { useId } from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '../../lib/utils';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, name, error, className, ...props }, ref) => {
    const id = useId();
    const { register } = useFormContext();

    return (
      <div className="flex flex-col w-full">
        {label && (
          <label htmlFor={id} className="label-caps">
            {label}
          </label>
        )}
        <textarea
          id={id}
          className={cn(
            "px-3 py-2 bg-white border border-slate-200 rounded text-xs transition-all min-h-[100px] resize-y leading-relaxed",
            "placeholder:text-slate-300 focus:outline-none focus:border-blue-600 focus:ring-0",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-500 focus:border-red-500",
            className
          )}
          {...register(name)}
          {...props}
        />
        {error && <p className="text-[10px] text-red-500 mt-1 font-medium">{error}</p>}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';
