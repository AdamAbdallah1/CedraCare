import { Users, Calendar, Activity } from "lucide-react";
import { usePatients } from "../../hooks/usePatients";
import { useAppointments } from "../../hooks/useAppointments";

export default function Dashboard() {
  const { patients } = usePatients();
  const { appointments } = useAppointments();

  const totalPatients = patients.length;
  const activePatients = patients.filter(p => p.status === "Active").length;
  const inactivePatients = patients.filter(p => p.status === "Inactive").length;

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-zinc-400 text-sm">Clinic overview</p>
      </div>

      <div className="grid grid-cols-3 gap-4">

        <Card icon={<Users size={18} />} title="Total Patients" value={totalPatients} />

        <Card icon={<Activity size={18} />} title="Active Patients" value={activePatients} />

        <Card icon={<Calendar size={18} />} title="Today Appointments" value={appointments.length} />

      </div>

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
          <h2 className="text-sm text-zinc-400">Patient Breakdown</h2>

          <div className="flex justify-between text-sm">
            <span>Active</span>
            <span className="text-green-400">{activePatients}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Inactive</span>
            <span className="text-zinc-400">{inactivePatients}</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
          <h2 className="text-sm text-zinc-400">Upcoming Appointments</h2>

          {appointments.map((a) => (
            <div key={a.id} className="flex justify-between text-sm text-zinc-300">
              <span>{a.type || "Appointment"}</span>
              <span>{a.time || "-"}</span>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

function Card({ icon, title, value }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">
      <div className="flex items-center gap-2 text-zinc-400 text-sm">
        {icon}
        {title}
      </div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}