import { z } from 'zod';
import { RESERVATION_GUEST_LIMITS, RESERVATION_SPACES } from '@/data/content';

const spaceValues = RESERVATION_SPACES.map((space) => space.value);

/** YYYY-MM-DD for today in the visitor's local timezone. */
export function todayIsoDate(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

export const reservationSchema = z.object({
  space: z
    .string({ required_error: 'Məkan seçin' })
    .refine((value) => spaceValues.includes(value), { message: 'Məkan seçin' }),
  date: z
    .string()
    .min(1, 'Tarix seçin')
    .refine((value) => value >= todayIsoDate(), { message: 'Keçmiş tarix seçilə bilməz' }),
  guests: z.coerce
    .number({ invalid_type_error: 'Qonaq sayını daxil edin' })
    .int('Tam ədəd daxil edin')
    .min(RESERVATION_GUEST_LIMITS.min, `Ən azı ${RESERVATION_GUEST_LIMITS.min} qonaq`)
    .max(RESERVATION_GUEST_LIMITS.max, `Ən çox ${RESERVATION_GUEST_LIMITS.max} qonaq`),
  fullName: z
    .string()
    .trim()
    .min(2, 'Ad və soyadınızı daxil edin')
    .max(80, 'Ad çox uzundur'),
  email: z.string().trim().min(1, 'E-poçt daxil edin').email('Düzgün e-poçt ünvanı daxil edin'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{9,20}$/, 'Düzgün telefon nömrəsi daxil edin (məs. +994 50 123 45 67)'),
});

/** Raw values as held by the form inputs. */
export type ReservationFormInput = z.input<typeof reservationSchema>;
/** Parsed, validated values. */
export type ReservationFormValues = z.output<typeof reservationSchema>;
