import { Link, useLocation } from "react-router-dom";
import { Home, Calendar, Users, Settings } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col">
      <div className="text-xl font-semibold mb-8">ClinicFlow</div>

      <nav className="flex flex-col gap-2">
        <NavItem to="/" label="Dashboard" icon={<Home size={18} />} active={isActive("/")} />
        <NavItem to="/patients" label="Patients" icon={<Users size={18} />} active={location.pathname.startsWith("/patients")} />
        <NavItem to="/appointments" label="Appointments" icon={<Calendar size={18} />} active={isActive("/appointments")} />
        <NavItem 
  to="/calendar" 
  label="Calendar" 
  icon={<Calendar size={18} />} 
  active={isActive("/calendar")} 
/>
        <NavItem to="/settings" label="Settings" icon={<Settings size={18} />} active={isActive("/settings")} />
      </nav>
    </div>
  );
}

function NavItem({ to, label, icon, active }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
        active ? "bg-violet-600/20 text-violet-400" : "hover:bg-zinc-800 text-zinc-300"
      }`}
    >
      {icon}
      {label}
    </Link>
  );
}