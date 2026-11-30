import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/** Centered 1280px max-width wrapper with responsive side gutters. */
export function Container({ as: Component = 'div', className, children }: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </Component>
  );
}
