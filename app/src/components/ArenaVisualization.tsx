type CourtStatus =
  | "available"
  | "booked"
  | "blocked";

interface Props {
  getStatus: (
    courtId: string
  ) => CourtStatus;
}

function CourtBox({
  name,
  status,
}: {
  name: string;
  status: CourtStatus;
}) {
  return (
    <div
      className={`rounded-xl p-4 text-center font-bold shadow-md transition-all duration-300 ${
        status === "available"
          ? "bg-green-100 border-2 border-green-500 text-green-700"
          : status === "booked"
          ? "bg-red-100 border-2 border-red-500 text-red-700"
          : "bg-gray-200 border-2 border-gray-400 text-gray-600"
      }`}
    >
      <p>{name}</p>

      <p className="text-sm mt-1 capitalize">
        {status}
      </p>
    </div>
  );
}

export default function ArenaVisualization({
  getStatus,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        Arena Overlap Visualization
      </h2>

      <div className="space-y-8">
        {/* 7v7-A */}
        <div className="flex justify-center">
          <div className="w-64">
            <CourtBox
              name="7v7-A"
              status={getStatus(
                "7v7-A"
              )}
            />
          </div>
        </div>

        {/* 5v5-A + 5v5-B */}
        <div className="grid grid-cols-2 gap-4">
          <CourtBox
            name="5v5-A"
            status={getStatus(
              "5v5-A"
            )}
          />

          <CourtBox
            name="5v5-B"
            status={getStatus(
              "5v5-B"
            )}
          />
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-300"></div>

        {/* 7v7-B */}
        <div className="flex justify-center">
          <div className="w-64">
            <CourtBox
              name="7v7-B"
              status={getStatus(
                "7v7-B"
              )}
            />
          </div>
        </div>

        {/* 5v5-B + 5v5-C */}
        <div className="grid grid-cols-2 gap-4">
          <CourtBox
            name="5v5-B"
            status={getStatus(
              "5v5-B"
            )}
          />

          <CourtBox
            name="5v5-C"
            status={getStatus(
              "5v5-C"
            )}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-400"></div>
          Available
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-400"></div>
          Booked
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-400"></div>
          Blocked
        </div>
      </div>
    </div>
  );
}