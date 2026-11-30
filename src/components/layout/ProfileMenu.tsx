import { useCallback, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProfileIcon } from '@/components/icons/ProfileIcon';
import { useClickOutside } from '@/hooks/useClickOutside';
import type { ProfileMenuItem } from '@/types';
import { cn } from '@/utils/cn';

interface ProfileMenuProps {
  readonly items: readonly ProfileMenuItem[];
  readonly onSelect: (item: ProfileMenuItem) => void;
}

export function ProfileMenu({ items, onSelect }: ProfileMenuProps) {
  const [open, setOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();

  const close = useCallback((restoreFocus = false): void => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  const outsideRefs = useMemo(() => [triggerRef, menuRef], []);
  const handleOutside = useCallback(() => close(false), [close]);
  useClickOutside(outsideRefs, handleOutside, open);

  const focusItem = (index: number): void => {
    const count = items.length;
    itemRefs.current[((index % count) + count) % count]?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusItem(event.key === 'ArrowDown' ? 0 : items.length - 1));
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const current = itemRefs.current.findIndex((el) => el === document.activeElement);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusItem(current + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusItem(current - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusItem(0);
        break;
      case 'End':
        event.preventDefault();
        focusItem(items.length - 1);
        break;
      case 'Escape':
        event.preventDefault();
        close(true);
        break;
      case 'Tab':
        close(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Profil menyusu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'grid h-8 w-8 place-items-center rounded-control border border-border-outline/40 bg-surface-muted text-brand-primary',
          'transition-[background-color,border-color,transform] duration-200 hover:border-brand-primary/30 hover:bg-[#E9E4DA] active:scale-95',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base',
          open && 'border-brand-primary/30 bg-[#E9E4DA]',
        )}
      >
        <ProfileIcon />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label="Profil"
            onKeyDown={handleMenuKeyDown}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="absolute right-0 top-[calc(100%+12px)] w-64 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated p-1.5 shadow-popover"
          >
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  onClick={() => {
                    onSelect(item);
                    close(true);
                  }}
                  className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition-colors hover:bg-surface-muted focus-visible:bg-surface-muted"
                >
                  <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" strokeWidth={1.75} />
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-ink-primary">{item.label}</span>
                    {item.description && (
                      <span className="mt-0.5 text-xs text-ink-muted">{item.description}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
