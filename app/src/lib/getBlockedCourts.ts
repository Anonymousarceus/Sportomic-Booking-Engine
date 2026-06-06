import { overlapMap } from "./overlapMap";

export function getBlockedCourts(
  bookedCourts: string[]
) {
  const blocked = new Set<string>();

  bookedCourts.forEach((court) => {
    overlapMap[court]?.forEach(
      (overlappingCourt) => {
        // don't block already booked courts
        if (
          !bookedCourts.includes(
            overlappingCourt
          )
        ) {
          blocked.add(overlappingCourt);
        }
      }
    );
  });

  return [...blocked];
}