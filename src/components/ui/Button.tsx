import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm border border-transparent',
      secondary: 'bg-slate-900 text-white hover:bg-black shadow-sm border border-transparent',
      outline: 'bg-transparent border border-slate-200 text-slate-600 hover:bg-slate-50',
      ghost: 'bg-transparent text-slate-500 hover:bg-slate-100 uppercase tracking-widest text-[10px] font-bold',
      danger: 'bg-white text-red-500 hover:bg-red-50 border border-red-100 uppercase tracking-tighter text-[10px]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold',
      md: 'px-4 py-2 text-xs uppercase tracking-widest font-bold',
      lg: 'px-6 py-3 text-sm uppercase tracking-widest font-bold',
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={cn(
          "inline-flex items-center justify-center rounded transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:pointer-events-none gap-2",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!isLoading && leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
