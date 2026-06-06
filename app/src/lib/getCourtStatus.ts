import { getBlockedCourts } from "./getBlockedCourts";

export function getCourtStatus(
  courtId: string,
  bookedCourts: string[]
) {
  // booked
  if (bookedCourts.includes(courtId)) {
    return "booked";
  }

  // blocked
  const blockedCourts =
    getBlockedCourts(bookedCourts);

  if (blockedCourts.includes(courtId)) {
    return "blocked";
  }

  // available
  return "available";
}