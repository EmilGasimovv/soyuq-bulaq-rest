import { useId, type ReactElement, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/utils/cn';

export interface FieldControlProps {
  readonly id: string;
  readonly 'aria-invalid': boolean;
  readonly 'aria-describedby': string | undefined;
}

interface FormFieldProps {
  readonly label: string;
  readonly error?: string;
  readonly hint?: ReactNode;
  readonly className?: string;
  /** Render prop so the field wires id / aria attributes into any control. */
  readonly children: (control: FieldControlProps) => ReactElement;
}

export const fieldControlClass =
  'block h-11 w-full rounded-control border border-border-outline/70 bg-surface-elevated px-3.5 font-sans text-sm text-ink-primary ' +
  'placeholder:text-ink-muted/70 transition-[border-color,box-shadow] duration-150 ' +
  'hover:border-brand-primary/40 focus:border-brand-primary focus:outline-none focus:ring-4 focus:ring-brand-primary/10 ' +
  'aria-[invalid=true]:border-red-700/70 aria-[invalid=true]:focus:ring-red-700/10';

export function FormField({ label, error, hint, className, children }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[13px] font-medium text-ink-primary">
        {label}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="text-xs text-red-800"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
