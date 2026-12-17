import type { CareerOpening } from "@/types";

/**
 * Approved active career openings.
 * Only positions with `active: true` are displayed publicly.
 */
const careerOpenings: CareerOpening[] = [];

export function getActiveCareerOpenings(): CareerOpening[] {
  return careerOpenings.filter((opening) => opening.active);
}
