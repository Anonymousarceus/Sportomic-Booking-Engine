import { create } from "zustand";

import { courts } from "../data/courts";

import { overlapMap } from "../lib/overlapMap";

import { Court } from "../types/court";

interface BookingState {
  courts: Court[];

  bookCourt: (courtId: string) => void;

  resetBookings: () => void;
}

export const useBookingStore =
  create<BookingState>((set) => ({
    courts,

    bookCourt: (courtId) =>
      set((state) => {
        const updatedCourts = state.courts.map(
          (court) => {
            // selected court
            if (court.id === courtId) {
              return {
                ...court,
                status: "booked" as const,
              };
            }

            // overlapping courts
            if (
              overlapMap[courtId]?.includes(
                court.id
              )
            ) {
              return {
                ...court,
                status: "blocked" as const,
              };
            }

            return court;
          }
        );

        return {
          courts: updatedCourts,
        };
      }),

    resetBookings: () =>
      set({
        courts: courts.map((court) => ({
          ...court,
          status: "available" as const,
        })),
      }),
  }));