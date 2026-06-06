"use client";

import { useState } from "react";

import { ALL_COURTS } from "./src/constants/courts";

import { getCourtStatus } from "./src/lib/getCourtStatus";

import ArenaVisualization from "./src/components/ArenaVisualization";

type CourtStatus =
  | "available"
  | "booked"
  | "blocked";

function CourtCard({
  name,
  status,
  onBook,
  onCancel,
}: {
  name: string;
  status: CourtStatus;
  onBook: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="border rounded-2xl p-5 shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-3">
        {name}
      </h2>

      <p
        className={`mb-4 font-medium ${
          status === "available"
            ? "text-green-600"
            : status === "booked"
            ? "text-red-600"
            : "text-gray-500"
        }`}
      >
        Status: {status}
      </p>

      {/* Available */}
      {status === "available" && (
        <button
          onClick={onBook}
          className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition"
        >
          Book
        </button>
      )}

      {/* Booked */}
      {status === "booked" && (
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
        >
          Cancel Booking
        </button>
      )}

      {/* Blocked */}
      {status === "blocked" && (
        <button
          disabled
          className="px-4 py-2 rounded-lg bg-gray-400 text-white cursor-not-allowed"
        >
          Blocked
        </button>
      )}
    </div>
  );
}

export default function Home() {
  const [showVisualization, setShowVisualization] =
  useState(false);
  const [bookedCourts, setBookedCourts] =
    useState<string[]>([]);

  // Book court
 const handleBookCourt = (
  courtId: string
) => {
  if (
    bookedCourts.includes(courtId)
  ) {
    return;
  }

  setBookedCourts((prev) => [
    ...prev,
    courtId,
  ]);

  // OPEN VISUALIZATION
  setShowVisualization(true);
};

  // Cancel booking
  const handleCancelBooking = (
  courtId: string
) => {
  setBookedCourts((prev) =>
    prev.filter(
      (id) => id !== courtId
    )
  );

  // OPEN VISUALIZATION
  setShowVisualization(true);
};

  // Reset all
  const handleReset = () => {
    setBookedCourts([]);
  };

  // Summary counts
  const bookedCount =
    bookedCourts.length;

  const blockedCount =
    ALL_COURTS.filter(
      (courtId) =>
        getCourtStatus(
          courtId,
          bookedCourts
        ) === "blocked"
    ).length;

  const availableCount =
    ALL_COURTS.filter(
      (courtId) =>
        getCourtStatus(
          courtId,
          bookedCourts
        ) === "available"
    ).length;

  // Separate sections
  const smallCourts =
    ALL_COURTS.filter((court) =>
      court.startsWith("5v5")
    );

  const largeCourts =
    ALL_COURTS.filter((court) =>
      court.startsWith("7v7")
    );
    const getStatus = (
  courtId: string
): CourtStatus => {
  return getCourtStatus(
    courtId,
    bookedCourts
  ) as CourtStatus;
};

  return (
    <main className="p-10 min-h-screen bg-gray-100">
      {/* Heading */}
      <h1 className="text-5xl font-bold mb-10">
        Sportomic Booking Engine
      </h1>

      {/* Summary */}
      {/* Top Dashboard */}
<div className="space-y-6 mb-12">
  {/* LEFT SIDE */}
  <div>
    {/* Summary */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-green-100 p-5 rounded-xl shadow">
        <h2 className="text-xl font-bold text-green-700">
          Available
        </h2>

        <p className="text-4xl font-bold mt-2">
          {availableCount}
        </p>
      </div>

      <div className="bg-red-100 p-5 rounded-xl shadow">
        <h2 className="text-xl font-bold text-red-700">
          Booked
        </h2>

        <p className="text-4xl font-bold mt-2">
          {bookedCount}
        </p>
      </div>

      <div className="bg-gray-200 p-5 rounded-xl shadow">
        <h2 className="text-xl font-bold text-gray-700">
          Blocked
        </h2>

        <p className="text-4xl font-bold mt-2">
          {blockedCount}
        </p>
      </div>
    </div>

    

    {/* Explanation */}
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-3">
        Overlap Logic
      </h2>

      <p className="text-gray-700 leading-7">
        Courts share physical
        overlap zones. Booking one
        arena dynamically blocks
        conflicting courts using the
        overlap mapping engine.
      </p>
    </div>
  </div>

  {/* RIGHT SIDE */}
  {/* <ArenaVisualization
    getStatus={getStatus}
  /> */}
</div>
      {/* 5v5 Courts */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">
          5v5 Courts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {smallCourts.map((courtId) => {
            const status =
              getCourtStatus(
                courtId,
                bookedCourts
              );

            return (
              <CourtCard
                key={courtId}
                name={courtId}
                status={status}
                onBook={() =>
                  handleBookCourt(
                    courtId
                  )
                }
                onCancel={() =>
                  handleCancelBooking(
                    courtId
                  )
                }
              />
            );
          })}
        </div>
      </section>

      {/* 7v7 Courts */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">
          7v7 Courts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {largeCourts.map((courtId) => {
            const status =
              getCourtStatus(
                courtId,
                bookedCourts
              );

            return (
              <CourtCard
                key={courtId}
                name={courtId}
                status={status}
                onBook={() =>
                  handleBookCourt(
                    courtId
                  )
                }
                onCancel={() =>
                  handleCancelBooking(
                    courtId
                  )
                }
              />
            );
          })}
        </div>
      </section>
      <div className="flex justify-end my-1">
  <button
    onClick={() =>
      setShowVisualization(true)
    }
    className="bg-black hover:bg-gray-800 text-white mx-5 px-5 py-3 rounded-xl transition"
  >
    View Arena Layout
  </button>
</div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl transition"
      >
        Reset All Bookings
      </button>
      {/* Visualization Modal */}
{showVisualization && (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl relative animate-in fade-in zoom-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b">
        <div>
          <h2 className="text-3xl font-bold">
            Arena Visualization
          </h2>

          <p className="text-gray-500 mt-1">
            Live overlap mapping
          </p>
        </div>

        <button
          onClick={() =>
            setShowVisualization(
              false
            )
          }
          className="text-gray-500 hover:text-black text-3xl"
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div className="p-6">
        <ArenaVisualization
          getStatus={getStatus}
        />
      </div>
    </div>
  </div>
)}
    </main>
  );
}