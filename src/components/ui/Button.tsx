import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from '@/types';
import { cn } from '@/utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly leadingIcon?: ReactNode;
  readonly trailingIcon?: ReactNode;
  readonly isLoading?: boolean;
}

const BASE =
  'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-control font-sans font-medium ' +
  'transition-[background-color,color,box-shadow,transform,border-color] duration-200 ease-out ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base ' +
  'disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white shadow-cta hover:bg-brand-primary-hover hover:-translate-y-px active:translate-y-0',
  ghost: 'bg-transparent text-ink-primary hover:bg-surface-muted',
  outline:
    'border border-border-outline/60 bg-surface-elevated text-brand-primary hover:border-brand-primary/40 hover:bg-surface-muted',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-[13px]',
  md: 'h-9 px-[29px] text-sm', // 36px tall, 118px wide for "Rezerv et" — matches mockup
  lg: 'h-12 px-8 text-[15px]',
  icon: 'h-8 w-8 p-0',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    leadingIcon,
    trailingIcon,
    isLoading = false,
    disabled,
    className,
    children,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled ?? isLoading}
      aria-busy={isLoading || undefined}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...rest}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      ) : (
        leadingIcon
      )}
      {children}
      {!isLoading && trailingIcon}
    </button>
  );
});
