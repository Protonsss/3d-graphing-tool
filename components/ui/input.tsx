import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-neon-cyan/30 bg-surface px-3 py-2 text-sm text-foreground',
          'placeholder:text-foreground-muted',
          'focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20 focus:outline-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'transition-all',
          'font-mono',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
