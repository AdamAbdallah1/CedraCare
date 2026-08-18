import { useEffect, useState } from "react";
import {
  getPatients,
  createPatient,
  deletePatient,
} from "../../services/patients.services";
import { Link } from "react-router-dom";
import AddPatientModal from "../../modals/AddPatientModal";

export default function Patients() {
  const [open, setOpen] = useState(false);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getPatients();
      setPatients(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (data) => {
    await createPatient(data);
    load();
  };

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-white">Patients</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-violet-600 px-4 py-2 rounded-lg text-sm"
        >
          Add Patient
        </button>
      </div>

      {/* CONTENT */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">

        {loading && (
          <div className="p-6 text-zinc-400 text-sm">
            Loading patients...
          </div>
        )}

        {!loading && patients.length === 0 && (
          <div className="p-6 text-zinc-400 text-sm">
            No patients found
          </div>
        )}

        {!loading && patients.map((p) => (
          <div
            key={p.id}
            className="grid grid-cols-6 p-4 border-b border-zinc-800 text-sm"
          >
            <div className="text-white">
              {p.firstName} {p.lastName}
            </div>

            <div className="text-zinc-400">{p.phone}</div>
            <div className="text-zinc-400">{p.age}</div>
            <div className="text-zinc-400">{p.status}</div>

            <Link
    to={`/patients/${p.id}`}
    className="text-violet-400 hover:text-violet-300"
>
    View
</Link>

            <button
              onClick={() => deletePatient(p.id).then(load)}
              className="text-red-400 hover:text-red-300"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

      <AddPatientModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleAdd}
      />

    </div>
  );
}