import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 transition-colors duration-200 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-300/30',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 transition-colors duration-200 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-300/30',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';
