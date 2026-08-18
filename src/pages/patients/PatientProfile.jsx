import { useState } from "react";
import { useParams } from "react-router-dom";

export default function PatientProfile() {
  const { id } = useParams();
  const [tab, setTab] = useState("overview");

  const patient = {
    id,
    firstName: "Ahmed",
    lastName: "Ali",
    phone: "+96170123456",
    age: 34,
    status: "Active",
  };

  return (
    <div className="space-y-6">

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex justify-between">
        <div>
          <h1 className="text-xl font-semibold">
            {patient.firstName} {patient.lastName}
          </h1>
          <p className="text-zinc-400 text-sm">{patient.phone}</p>
        </div>

        <button className="px-4 py-2 bg-violet-600 rounded-lg text-sm">
          New Appointment
        </button>
      </div>

      <div className="flex gap-2 text-sm">
        {["overview","appointments","notes","history"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1 rounded-lg ${
              tab === t ? "bg-violet-600 text-white" : "text-zinc-400"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
            Age: {patient.age}
          </div>
          <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
            Status: {patient.status}
          </div>
          <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
            Phone: {patient.phone}
          </div>
        </div>
      )}

      {tab === "appointments" && (
        <div className="text-zinc-400 text-sm">
          No appointments yet
        </div>
      )}

      {tab === "notes" && (
        <textarea className="w-full h-40 bg-zinc-900 border border-zinc-800 p-3 rounded-lg" />
      )}

      {tab === "history" && (
        <div className="text-zinc-400 text-sm">No history yet</div>
      )}

    </div>
  );
}