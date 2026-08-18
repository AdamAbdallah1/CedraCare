import { useState, useEffect, useMemo } from "react";
import { useAppointments } from "../../hooks/useAppointments";
import AddAppointmentModal from "../../modals/AddAppointmentModal";
import { getPatients } from "../../services/patients.services";
import { useAuth } from "../../context/AuthContext";

export default function Calendar() {
  const { clinicId } = useAuth();

  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split("T")[0];
  });

  const {
    appointments,
    add,
    remove,
    loading,
  } = useAppointments(selectedDate);

  const [open, setOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");

  const [patients, setPatients] = useState([]);

  const hours = useMemo(
    () => [
      "08:00","08:30","09:00","09:30","10:00",
      "10:30","11:00","11:30","12:00","13:00",
      "14:00","15:00","16:00","17:00"
    ],
    []
  );

  // LOAD PATIENTS
  useEffect(() => {
    const loadPatients = async () => {
      if (!clinicId) return;
      const data = await getPatients(clinicId);
      setPatients(data);
    };

    loadPatients();
  }, [clinicId]);

  // MAP for O(1) lookup (important scaling improvement)
  const patientMap = useMemo(() => {
    const map = new Map();
    patients.forEach((p) => {
      map.set(p.id, p);
    });
    return map;
  }, [patients]);

  const getAppointment = (time) =>
    appointments.find((a) => a.time === time);

  const handleAdd = (data) => {
    add({
      patientId: data.patientId,
      type: data.type,
      time: selectedTime,
      date: selectedDate,
      status: "Pending",
    });
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">Calendar</h1>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="mt-2 bg-zinc-900 border border-zinc-800 text-white px-3 py-2 rounded-lg"
        />
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="text-sm text-zinc-400">
          Loading appointments...
        </div>
      )}

      {/* GRID */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">

        {hours.map((time) => {
          const appt = getAppointment(time);
          const patient = appt ? patientMap.get(appt.patientId) : null;

          return (
            <div
              key={time}
              onClick={() => {
                if (!appt) {
                  setSelectedTime(time);
                  setOpen(true);
                }
              }}
              className={`flex justify-between p-3 rounded-lg border cursor-pointer transition ${
                appt
                  ? "bg-violet-600/10 border-violet-600/30"
                  : "bg-zinc-800/40 border-zinc-700 hover:bg-zinc-800"
              }`}
            >

              {/* TIME */}
              <div className="text-sm text-zinc-300 w-20">
                {time}
              </div>

              {/* APPOINTMENT */}
              {appt ? (
                <div className="flex items-center gap-4">

                  <div className="text-sm text-white">
                    {patient
                      ? `${patient.firstName} ${patient.lastName}`
                      : "Unknown Patient"}
                  </div>

                  <div className="text-xs text-zinc-400">
                    {appt.type}
                  </div>

                  <span className="text-xs px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-400">
                    {appt.status}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(appt.id);
                    }}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>

                </div>
              ) : (
                <div className="text-xs text-zinc-500">
                  Empty slot
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* MODAL */}
      <AddAppointmentModal
        open={open}
        onClose={() => setOpen(false)}
        patients={patients}
        onSave={handleAdd}
        time={selectedTime}
      />
    </div>
  );
}