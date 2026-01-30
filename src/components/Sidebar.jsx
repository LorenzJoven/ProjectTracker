import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  CheckSquare,
  Calendar,
  Users,
  BarChart2,
  FileText,
  Settings,
  X,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", to: "/", icon: LayoutDashboard },
  { name: "Projects", to: "/projects", icon: Folder },
  { name: "Tasks", to: "/tasks", icon: CheckSquare },
  { name: "Calendar", to: "/calendar", icon: Calendar },
  { name: "Team", to: "/team", icon: Users },
  { name: "Reports", to: "/reports", icon: BarChart2 },
  { name: "Files", to: "/files", icon: FileText },
  { name: "Settings", to: "/settings", icon: Settings },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static z-40 top-0 left-0 h-full w-64
        bg-white dark:bg-slate-900
        border-r border-slate-200 dark:border-slate-800
        transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* LOGO / HEADER */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-xl font-bold tracking-tight text-blue-600">
            ProjTrack
          </h1>
          <button
            className="md:hidden text-slate-600 dark:text-slate-300"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* NAV */}
        <nav className="px-3 py-4 space-y-1">
          {navItems.map(({ name, to, icon: Icon }) => (
            <NavLink
              key={name}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `
                group flex items-center gap-3
                px-4 py-2.5 rounded-xl
                text-sm font-medium
                transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }
              `
              }
            >
              <Icon
                size={18}
                className="shrink-0 opacity-90 group-hover:opacity-100"
              />
              <span className="truncate">{name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
