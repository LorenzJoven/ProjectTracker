import { useState, useEffect } from "react";
import AuthModal from "../components/AuthModal";

export default function Landing() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center px-6">
      <div className="max-w-xl text-center text-white space-y-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          ProjTrack
        </h1>

        <p className="text-lg text-blue-100">
          Track projects, monitor progress, and manage tasks in one place.
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setOpen(true)}
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold
                       hover:bg-blue-100 transition-transform hover:scale-105"
          >
            Get Started
          </button>

          <button
            className="border border-white/50 px-6 py-3 rounded-lg
                       hover:bg-white/10 transition"
          >
            Learn More
          </button>
        </div>

        <p className="text-sm text-blue-200">
          Simple. Fast. Built for productivity.
        </p>
      </div>

      {open && <AuthModal onClose={() => setOpen(false)} />}
    </div>
  );
}
