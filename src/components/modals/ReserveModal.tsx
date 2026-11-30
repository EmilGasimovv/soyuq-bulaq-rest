import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, Users, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { FormField, fieldControlClass } from '@/components/ui/FormField';
import { RESERVATION_GUEST_LIMITS, RESERVATION_SPACES } from '@/data/content';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import {
  reservationSchema,
  todayIsoDate,
  type ReservationFormInput,
  type ReservationFormValues,
} from '@/schemas/reservation';
import { submitReservation, type ReservationConfirmation } from '@/services/reservation';
import { cn } from '@/utils/cn';

interface ReserveModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

type SubmitState =
  | { readonly status: 'idle' }
  | { readonly status: 'error'; readonly message: string }
  | { readonly status: 'success'; readonly confirmation: ReservationConfirmation };

const DEFAULT_VALUES: ReservationFormInput = {
  space: '',
  date: '',
  guests: 2,
  fullName: '',
  email: '',
  phone: '',
};

const dateFormatter = new Intl.DateTimeFormat('az-AZ', { day: 'numeric', month: 'long', year: 'numeric' });

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return dateFormatter.format(new Date(year, month - 1, day));
}

function spaceLabel(value: string): string {
  return RESERVATION_SPACES.find((space) => space.value === value)?.label ?? value;
}

export function ReserveModal({ open, onClose }: ReserveModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormInput, unknown, ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });

  useLockBodyScroll(open);
  useFocusTrap(dialogRef, { active: open, onEscape: onClose });

  // Reset the form after the exit animation so content doesn't flash.
  useEffect(() => {
    if (open) return undefined;
    const timer = window.setTimeout(() => {
      reset(DEFAULT_VALUES);
      setSubmitState({ status: 'idle' });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [open, reset]);

  const onSubmit = useCallback(async (values: ReservationFormValues): Promise<void> => {
    try {
      const confirmation = await submitReservation(values);
      setSubmitState({ status: 'success', confirmation });
    } catch {
      setSubmitState({ status: 'error', message: 'Rezerv göndərilmədi. Zəhmət olmasa yenidən cəhd edin.' });
    }
  }, []);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="reserve-modal"
          className="fixed inset-0 z-modal flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-ink-primary/40 backdrop-blur-[2px]"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface-elevated shadow-popover outline-none sm:max-w-xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Bağla"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-control text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              {submitState.status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center px-6 pb-8 pt-12 text-center sm:px-10"
                >
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.08 }}
                    className="grid h-14 w-14 place-items-center rounded-full bg-brand-primary/10 text-brand-primary"
                  >
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </motion.span>
                  <h2 id={titleId} className="mt-5 font-serif text-3xl font-medium text-brand-primary">
                    Rezerviniz qəbul edildi
                  </h2>
                  <p id={descriptionId} className="mt-2 max-w-sm text-sm text-ink-muted">
                    Təsdiq məlumatı {submitState.confirmation.values.email} ünvanına göndəriləcək.
                  </p>

                  <dl className="mt-7 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle text-left text-sm">
                    {[
                      ['Kod', submitState.confirmation.reference],
                      ['Məkan', spaceLabel(submitState.confirmation.values.space)],
                      ['Tarix', formatDate(submitState.confirmation.values.date)],
                      ['Qonaq', String(submitState.confirmation.values.guests)],
                    ].map(([term, detail]) => (
                      <div key={term} className="bg-surface-base px-4 py-3">
                        <dt className="text-xs text-ink-muted">{term}</dt>
                        <dd className="mt-0.5 font-medium tabular-nums text-ink-primary">{detail}</dd>
                      </div>
                    ))}
                  </dl>

                  <Button size="lg" className="mt-8 w-full" onClick={onClose}>
                    Bağla
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit(onSubmit)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex min-h-0 flex-col"
                >
                  <div className="border-b border-border-subtle px-6 pb-5 pt-7 sm:px-8">
                    <h2 id={titleId} className="font-serif text-3xl font-medium text-brand-primary">
                      Rezerv et
                    </h2>
                    <p id={descriptionId} className="mt-1 text-sm text-ink-muted">
                      Məlumatları doldurun, komandamız rezervi təsdiqləmək üçün sizinlə əlaqə saxlayacaq.
                    </p>
                  </div>

                  <div className="grid min-h-0 flex-1 grid-cols-1 gap-x-4 gap-y-5 overflow-y-auto px-6 py-6 sm:grid-cols-2 sm:px-8">
                    <FormField label="Məkan" error={errors.space?.message} className="sm:col-span-2">
                      {(control) => (
                        <div role="radiogroup" aria-describedby={control['aria-describedby']} className="grid grid-cols-3 gap-2">
                          {RESERVATION_SPACES.map((space, index) => (
                            <label key={space.value} className="relative">
                              <input
                                type="radio"
                                value={space.value}
                                id={index === 0 ? control.id : undefined}
                                aria-invalid={control['aria-invalid']}
                                className="peer sr-only"
                                {...register('space')}
                              />
                              <span
                                className={cn(
                                  'flex h-11 cursor-pointer items-center justify-center rounded-control border border-border-outline/70 bg-surface-elevated px-2 text-center text-sm text-ink-primary transition-all',
                                  'hover:border-brand-primary/40 peer-checked:border-brand-primary peer-checked:bg-brand-primary peer-checked:text-white',
                                  'peer-focus-visible:ring-4 peer-focus-visible:ring-brand-primary/15',
                                )}
                              >
                                {space.label}
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                    </FormField>

                    <FormField label="Tarix" error={errors.date?.message}>
                      {(control) => (
                        <div className="relative">
                          <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                          <input type="date" min={todayIsoDate()} className={cn(fieldControlClass, 'pl-10')} {...control} {...register('date')} />
                        </div>
                      )}
                    </FormField>

                    <FormField label="Qonaq sayı" error={errors.guests?.message}>
                      {(control) => (
                        <div className="relative">
                          <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                          <input
                            type="number"
                            inputMode="numeric"
                            min={RESERVATION_GUEST_LIMITS.min}
                            max={RESERVATION_GUEST_LIMITS.max}
                            className={cn(fieldControlClass, 'pl-10 tabular-nums')}
                            {...control}
                            {...register('guests')}
                          />
                        </div>
                      )}
                    </FormField>

                    <FormField label="Ad və soyad" error={errors.fullName?.message} className="sm:col-span-2">
                      {(control) => (
                        <input type="text" autoComplete="name" placeholder="Adınız Soyadınız" className={fieldControlClass} {...control} {...register('fullName')} />
                      )}
                    </FormField>

                    <FormField label="E-poçt" error={errors.email?.message}>
                      {(control) => (
                        <input type="email" autoComplete="email" placeholder="ad@nümunə.az" className={fieldControlClass} {...control} {...register('email')} />
                      )}
                    </FormField>

                    <FormField label="Telefon" error={errors.phone?.message}>
                      {(control) => (
                        <input type="tel" autoComplete="tel" placeholder="+994 50 123 45 67" className={fieldControlClass} {...control} {...register('phone')} />
                      )}
                    </FormField>

                    {submitState.status === 'error' && (
                      <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
                        {submitState.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse gap-3 border-t border-border-subtle px-6 py-5 sm:flex-row sm:justify-end sm:px-8">
                    <Button variant="ghost" size="lg" onClick={onClose}>
                      Ləğv et
                    </Button>
                    <Button type="submit" size="lg" isLoading={isSubmitting}>
                      Rezervi təsdiqlə
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
