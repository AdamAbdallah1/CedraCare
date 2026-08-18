import { useState, useEffect } from "react";

export default function AddAppointmentModal({
  open,
  onClose,
  onSave,
  patients = [],
  time,
}) {
  const [form, setForm] = useState({
    patientId: "",
    type: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setForm({ patientId: "", type: "" });
      setError("");
      setLoading(false);
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    setError("");

    if (!time) {
      setError("No time slot selected");
      return;
    }

    if (!form.patientId || !form.type) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await onSave({
        patientId: Number(form.patientId), // normalize type
        type: form.type.trim(),
        time,
      });

      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to create appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="w-[500px] bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">

        {/* HEADER */}
        <div>
          <h2 className="text-xl font-semibold text-white">
            New Appointment
          </h2>

          <p className="text-zinc-400 text-sm">
            Slot:{" "}
            <span className="text-white">
              {time || "Not selected"}
            </span>
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="text-sm text-red-400">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="space-y-3">

          <select
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName
                  ? `${p.firstName} ${p.lastName || ""}`
                  : p.name}
              </option>
            ))}
          </select>

          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="Type (Checkup, Follow-up...)"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          />

        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-4">

          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-zinc-400"
          >
            Cancel
          </button>

          <button
            disabled={!time || !form.patientId || !form.type || loading}
            onClick={handleSave}
            className="px-4 py-2 bg-violet-600 disabled:opacity-50 rounded-lg text-sm"
          >
            {loading ? "Saving..." : "Save"}
          </button>

        </div>

      </div>

    </div>
  );
}