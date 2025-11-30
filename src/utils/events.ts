import type { Event } from "../types";

export const SLOTS_PER_HOUR = 4;

export function checkEventOverlap(
  newEvent: Event,
  existingEvents: Event[]
): boolean {
  const evStart = Math.round(newEvent.start * SLOTS_PER_HOUR);
  const evSlots = Math.max(1, Math.round(newEvent.duration * SLOTS_PER_HOUR));
  const evEnd = evStart + evSlots;

  return existingEvents.some((e) => {
    if (e.day !== newEvent.day || e.venue !== newEvent.venue) return false;

    const s = Math.round(e.start * SLOTS_PER_HOUR);
    const slots = Math.max(1, Math.round(e.duration * SLOTS_PER_HOUR));
    const end = s + slots;

    return evStart < end && s < evEnd;
  });
}

export default checkEventOverlap;
