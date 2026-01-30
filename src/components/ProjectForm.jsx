import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function ProjectForm({ user }) {
  /* ======================================================
     STATE
     ====================================================== */

  // Required project title (quick add input)
  const [title, setTitle] = useState("");

  // Prevents duplicate submissions & disables inputs
  const [loading, setLoading] = useState(false);

  // Controls visibility of the project details modal
  const [showDetails, setShowDetails] = useState(false);

  // Optional project metadata
  const [details, setDetails] = useState({
    purpose: "",
    category: "",
    startDate: "",
    endDate: "",
  });

  // Do not render anything if user is not authenticated
  if (!user) return null;

  /* ======================================================
     STEP 1: QUICK ADD SUBMIT
     ====================================================== */

  // Triggered when user clicks "Add"
  // Only opens the details modal if a valid title exists
  const submit = (e) => {
    e.preventDefault();

    // Prevent empty project titles
    if (!title.trim()) return;

    // Open the details modal
    setShowDetails(true);
  };

  /* ======================================================
     STEP 2: SAVE PROJECT TO FIRESTORE
     ====================================================== */

  const saveProject = async () => {
    try {
      setLoading(true);

      // Create a new project document in Firestore
      await addDoc(collection(db, "projects"), {
        /* ---------------- REQUIRED ---------------- */
        title: title.trim(),              // Project name
        uid: user.uid,                    // Owner (logged-in user)

        /* ---------------- OPTIONAL ---------------- */
        purpose: details.purpose || "",
        category: details.category || "",
        startDate: details.startDate || null,
        endDate: details.endDate || null,

        /* ---------------- SYSTEM ---------------- */
        status: "Pending",                // Default project state

        // Reliable client-side timestamp (used for pagination)
        createdAtClient: Date.now(),

        // Server timestamp (used for auditing / consistency)
        createdAt: serverTimestamp(),
      });

      /* ---------------- RESET STATE AFTER SAVE ---------------- */
      setTitle("");
      setDetails({
        purpose: "",
        category: "",
        startDate: "",
        endDate: "",
      });
      setShowDetails(false);
    } finally {
      setLoading(false);
    }
  };

  /* ======================================================
     UI
     ====================================================== */

  return (
    <>
      {/* ==================================================
          QUICK ADD FORM
          ================================================== */}
      <form onSubmit={submit} className="flex gap-3">
        {/* Project title input */}
        <input
          className="flex-1 border rounded-lg px-4 py-2 text-sm
                     bg-white dark:bg-slate-900
                     text-slate-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="New project name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />

        {/* Opens details modal */}
        <button
          disabled={loading}
          className="bg-green-600 hover:bg-green-700
                     disabled:opacity-50
                     text-white px-5 py-2 rounded-lg
                     text-sm font-mediummedium transition"
        >
          Add
        </button>
      </form>

      {/* ==================================================
          DETAILS MODAL
          ================================================== */}
      {showDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center
                     bg-black/40 backdrop-blur-sm"
        >
          <div
            className="bg-white dark:bg-slate-800
                       w-full max-w-md rounded-2xl p-6
                       shadow-xl animate-scaleIn"
          >
            {/* Project title (read-only display) */}
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
              {title}
            </h2>

            {/* Purpose / description */}
            <textarea
              placeholder="Purpose / Description (optional)"
              className="w-full mb-3 rounded-lg border px-3 py-2 text-sm
                         bg-white dark:bg-slate-900
                         text-slate-900 dark:text-white"
              value={details.purpose}
              onChange={(e) =>
                setDetails({ ...details, purpose: e.target.value })
              }
            />

            {/* Category selector */}
            <select
              className="w-full mb-3 rounded-lg border px-3 py-2 text-sm
                         bg-white dark:bg-slate-900
                         text-slate-900 dark:text-white"
              value={details.category}
              onChange={(e) =>
                setDetails({ ...details, category: e.target.value })
              }
            >
              <option value="">Select category (optional)</option>
              <option>Development</option>
              <option>Design</option>
              <option>Research</option>
              <option>Academic</option>
              <option>Personal</option>
            </select>

            {/* Start / End dates */}
            <div className="flex gap-3 mb-4">
              <input
                type="date"
                className="flex-1 rounded-lg border px-3 py-2 text-sm
                           bg-white dark:bg-slate-900
                           text-slate-900 dark:text-white"
                value={details.startDate}
                onChange={(e) =>
                  setDetails({ ...details, startDate: e.target.value })
                }
              />

              <input
                type="date"
                className="flex-1 rounded-lg border px-3 py-2 text-sm
                           bg-white dark:bg-slate-900
                           text-slate-900 dark:text-white"
                value={details.endDate}
                onChange={(e) =>
                  setDetails({ ...details, endDate: e.target.value })
                }
              />
            </div>

            {/* Modal actions */}
            <div className="flex justify-end gap-2">
              {/* Close modal without saving */}
              <button
                onClick={() => setShowDetails(false)}
                className="px-4 py-2 rounded-lg text-sm
                           bg-slate-200 dark:bg-slate-700"
                disabled={loading}
              >
                Skip
              </button>

              {/* Persist project to Firestore */}
              <button
                onClick={saveProject}
                disabled={loading}
                className="px-4 py-2 rounded-lg text-sm
                           bg-blue-600 text-white
                           hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
