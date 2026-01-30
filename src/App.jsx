import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Routes, Route, Navigate } from "react-router-dom";
import { auth } from "./lib/firebase";

import Landing from "./pages/ProjLanding";
import Dashboard from "./pages/ProjDashboard";
import Calendar from "./pages/Calendar";

export default function App() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u ?? null);
    });
    return () => unsub();
  }, []);

  if (user === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Checking authentication…</p>
      </div>
    );
  }

  // NOT LOGGED IN
  if (!user) {
    return <Landing />;
  }

  // LOGGED IN → ROUTES
  return (
    <Routes>
      <Route path="/" element={<Dashboard user={user} />} />
      <Route path="/calendar" element={<Calendar />} />

      {/* safety fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
