import type { ReservationFormValues } from '@/schemas/reservation';

export interface ReservationConfirmation {
  readonly reference: string;
  readonly values: ReservationFormValues;
}

/**
 * Submits a reservation.
 * TODO(api): replace with the real booking endpoint once it exists — there is
 * no backend yet, so this resolves locally after a short latency.
 */
export async function submitReservation(
  values: ReservationFormValues,
): Promise<ReservationConfirmation> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 900));
  const reference = `SB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return { reference, values };
}
