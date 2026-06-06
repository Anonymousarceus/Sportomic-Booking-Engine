interface Props {
  name: string;

  status:
    | "available"
    | "booked"
    | "blocked";

  onBook: () => void;

  onCancel: () => void;
}

export default function CourtCard({
  name,
  status,
  onBook,
  onCancel,
}: Props) {
  return (
    <div className="border rounded-2xl p-5 shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-3">
        {name}
      </h2>

      <p
        className={`mt-2 font-medium ${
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
          className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
        >
          Book
        </button>
      )}

      {/* Booked */}
      {status === "booked" && (
        <button
          onClick={onCancel}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          Cancel Booking
        </button>
      )}

      {/* Blocked */}
      {status === "blocked" && (
        <button
          disabled
          className="mt-4 bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed"
        >
          Blocked
        </button>
      )}
    </div>
  );
}