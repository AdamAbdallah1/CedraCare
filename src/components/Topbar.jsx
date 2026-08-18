import { useState } from "react";
import { Search, Bell, Globe, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Topbar() {
  const { user, clinic, role } = useAuth();
  const [query, setQuery] = useState("");

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="h-14 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950">

      {/* SEARCH */}
      <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg w-80">
        <Search size={16} className="text-zinc-400" />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patients, appointments..."
          className="bg-transparent outline-none text-sm w-full text-white"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4 text-zinc-400">

        {/* CLINIC NAME (FIXED) */}
        <div className="text-xs text-zinc-500 hidden md:block">
          Clinic:{" "}
          <span className="text-zinc-300">
            {clinic?.name || "Loading..."}
          </span>
        </div>

        {/* ROLE BADGE (NEW but minimal) */}
        <div className="text-[10px] px-2 py-1 rounded bg-zinc-800 text-zinc-300 hidden md:block">
          {role}
        </div>

        {/* LANGUAGE (UI ONLY FOR NOW) */}
        <Globe size={18} />

        {/* NOTIFICATIONS (STATIC STRUCTURE) */}
        <div className="relative">
          <Bell size={18} />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-violet-500 rounded-full"></div>
        </div>

        {/* USER MENU */}
        <div className="flex items-center gap-2 ml-2">

          <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs">
            {user?.email?.charAt(0).toUpperCase() || "U"}
          </div>

          <button
            onClick={handleLogout}
            className="text-zinc-500 hover:text-red-400"
          >
            <LogOut size={16} />
          </button>

        </div>

      </div>
    </div>
  );
}