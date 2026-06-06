export type CourtType = "5v5" | "7v7";

export type CourtStatus =
  | "available"
  | "booked"
  | "blocked";

export interface Court {
  id: string;
  name: string;
  type: CourtType;
  status: CourtStatus;
}