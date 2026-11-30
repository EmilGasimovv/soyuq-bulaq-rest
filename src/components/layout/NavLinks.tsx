import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import type { NavItem, SectionId } from '@/types';
import { cn } from '@/utils/cn';

interface NavLinksProps {
  readonly items: readonly NavItem[];
  readonly activeId: SectionId | null;
  readonly onNavigate: (id: SectionId) => void;
  readonly className?: string;
}

export function NavLinks({ items, activeId, onNavigate, className }: NavLinksProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: SectionId): void => {
    // Let modified clicks (new tab, etc.) behave natively.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <nav aria-label="Əsas naviqasiya" className={className}>
      <ul className="flex items-center gap-[30px]">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id} className="relative">
              <a
                href={item.href}
                onClick={(event) => handleClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'group relative block rounded-sm py-2 font-sans text-sm leading-none text-ink-primary',
                  'transition-colors duration-200 hover:text-brand-primary',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-base',
                  isActive && 'text-brand-primary',
                )}
              >
                {item.label}
                {/* Hover hint — sits under the active indicator */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand-primary/40 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px bg-brand-primary"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
