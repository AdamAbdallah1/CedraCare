import { useState } from "react";

export default function AddPatientModal({ open, onClose, onSave }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName) return;

    onSave(form);

    setForm({
      firstName: "",
      lastName: "",
      phone: "",
      age: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="w-[520px] bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5 shadow-2xl">

        <div>
          <h2 className="text-xl font-semibold text-white">Add Patient</h2>
          <p className="text-zinc-400 text-sm">
            Create a new patient record
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">

          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
          />

          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
          />

        </div>

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
        />

        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
        />

        <div className="flex justify-end gap-2 pt-2">

          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 rounded-lg text-sm font-medium"
          >
            Save Patient
          </button>

        </div>

      </div>
    </div>
  );
}