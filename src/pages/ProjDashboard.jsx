import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";
import UserBar from "../components/UserBar";

export default function ProjDashboard({ user }) {
  const [filter, setFilter] = useState("all");
  const [stats, setStats] = useState({ total: 0, pending: 0, done: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Light mode is default; restore saved preference only if user previously chose dark
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (_) {}
  }, [dark]);

  return (
    <div className="min-h-screen flex bg-slate-100 dark:bg-slate-900">
      {/* SIDEBAR */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="
          sticky top-0 z-20
          bg-white/80 dark:bg-slate-900/80
          backdrop-blur
          border-b border-slate-200 dark:border-slate-700
          px-6 py-4
          flex justify-between items-center
        ">
          <button
            className="md:hidden text-xl text-slate-900 dark:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDark(!dark)}
              className="text-sm px-3 py-1 rounded-lg
                        bg-slate-200 dark:bg-slate-700"
            >
              {dark ? "☀ Light" : "🌙 Dark"}
            </button>
            <UserBar user={user} />
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 p-6 max-w-6xl w-full mx-auto">
          {/* TITLE */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Your Projects
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Manage and track your work
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <StatCard label="Total Projects" value={stats.total} />
            <StatCard label="Pending" value={stats.pending} />
            <StatCard label="Completed" value={stats.done} />
          </div>

          {/* CREATE */}
          <div className="card mb-8">
            <ProjectForm user={user} />
          </div>

          {/* FILTERS */}
          <div className="flex gap-3 mb-4 flex-wrap">
            {["all", "Pending", "Done"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1 rounded-full text-sm font-medium
                  ${
                    filter === f
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* LIST */}
          <div className="card">
            <ProjectList
              user={user}
              filter={filter}
              onStats={setStats}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

/* --- Stat Card --- */
function StatCard({ label, value }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
        {value}
      </p>
    </div>
  );
}
