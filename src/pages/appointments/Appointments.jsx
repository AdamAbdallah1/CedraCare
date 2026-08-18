import { useEffect, useState } from "react";
import {
  createAppointment,
  getAppointments,
  deleteAppointment
} from "../../services/appointments.services";

import AddAppointmentModal from "../../modals/AddAppointmentModal";

export default function Appointments() {
  const [open, setOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getAppointments();
    setAppointments(data);
  };

  const handleAdd = async (data) => {
  const selectedPatient = patients.find(
    (p) => p.id === data.patientId
  );

  await createAppointment({
    patientId: data.patientId,
    patientName: selectedPatient
      ? `${selectedPatient.firstName} ${selectedPatient.lastName}`
      : "Unknown",
    type: data.type,
    time: data.time,
    status: "Pending",
  });

  load();
};

  return (
    <div className="space-y-6">

      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">Appointments</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-violet-600 px-4 py-2 rounded-lg text-sm"
        >
          New Appointment
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl">

        {appointments.map((a) => (
          <div
            key={a.id}
            className="grid grid-cols-5 p-4 border-b border-zinc-800 text-sm"
          >
            <div>{a.patientId}</div>
            <div>{a.time}</div>
            <div>{a.type}</div>
            <div>{a.status}</div>

            <button
              onClick={() => deleteAppointment(a.id).then(load)}
              className="text-red-400"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

      <AddAppointmentModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleAdd}
      />

    </div>
  );
}