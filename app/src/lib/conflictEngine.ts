import { overlapMap } from "./overlapMap";

export function getBlockedCourts(
  bookedCourts: string[]
) {
  const blocked = new Set<string>();

  bookedCourts.forEach((court) => {
    overlapMap[court]?.forEach((overlap) => {
      blocked.add(overlap);
    });
  });

  return [...blocked];
}