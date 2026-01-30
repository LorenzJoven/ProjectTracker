import { useState } from "react";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function ProjectItem({ project }) {
  const [mode, setMode] = useState(null);

  const [editData, setEditData] = useState({
    title: project.title,
    purpose: project.purpose || "",
    category: project.category || "",
    startDate: project.startDate || "",
    endDate: project.endDate || "",
    status: project.status,
  });

  const saveEdit = async () => {
    await updateDoc(doc(db, "projects", project.id), editData);
    setMode(null);
  };

  const remove = async () => {
    await deleteDoc(doc(db, "projects", project.id));
    setMode(null);
  };

  return (
    <>
      {/* PROJECT LIST ITEM */}
      <li
        className="border rounded-xl p-4 flex justify-between gap-4
                   bg-white dark:bg-slate-900
                   hover:bg-slate-50 dark:hover:bg-slate-800
                   transition"
      >
        <div className="space-y-1">
          <p className="font-semibold text-slate-900 dark:text-white">
            {project.title}
          </p>

          <span
            className={`inline-block text-xs px-2 py-0.5 rounded-full
              ${
                project.status === "Done"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
          >
            {project.status}
          </span>
        </div>

        <div className="flex gap-3 text-sm items-center">
          <button
            onClick={() => setMode("view")}
            className="text-blue-600 hover:underline"
          >
            View
          </button>
          <button
            onClick={() => setMode("edit")}
            className="text-indigo-600 hover:underline"
          >
            Edit
          </button>
          <button
            onClick={() => setMode("delete")}
            className="text-red-600 hover:underline"
          >
            Delete
          </button>
        </div>
      </li>

      {/* MODAL */}
      {mode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center
                        bg-black/40 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800
                          w-full max-w-md rounded-2xl p-6
                          shadow-xl">

            {/* VIEW MODE */}
            {mode === "view" && (
              <>
                <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
                  {project.title}
                </h2>

                <Detail label="Purpose" value={project.purpose} />
                <Detail label="Category" value={project.category} />
                <Detail label="Start Date" value={project.startDate} />
                <Detail label="End Date" value={project.endDate} />
                <Detail label="Status" value={project.status} />

                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => setMode(null)}
                    className="px-4 py-2 rounded-lg text-sm
                               bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Close
                  </button>
                </div>
              </>
            )}

            {/* EDIT MODE */}
            {mode === "edit" && (
              <>
                <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                  Edit Project
                </h2>

                <div className="space-y-4">
                  {/* TITLE */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Project Title
                    </label>
                    <input
                      className="input"
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                    />
                  </div>

                  {/* PURPOSE */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Purpose / Description
                    </label>
                    <textarea
                      className="input"
                      rows={3}
                      value={editData.purpose}
                      onChange={(e) =>
                        setEditData({ ...editData, purpose: e.target.value })
                      }
                    />
                  </div>

                  {/* CATEGORY */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Category
                    </label>
                    <select
                      className="input"
                      value={editData.category}
                      onChange={(e) =>
                        setEditData({ ...editData, category: e.target.value })
                      }
                    >
                      <option value="">Select category</option>
                      <option>Development</option>
                      <option>Design</option>
                      <option>Research</option>
                      <option>Academic</option>
                      <option>Personal</option>
                    </select>
                  </div>

                  {/* DATES */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Dates
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        className="input"
                        value={editData.startDate}
                        onChange={(e) =>
                          setEditData({ ...editData, startDate: e.target.value })
                        }
                      />
                      <input
                        type="date"
                        className="input"
                        value={editData.endDate}
                        onChange={(e) =>
                          setEditData({ ...editData, endDate: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {/* STATUS */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      Status
                    </label>
                    <select
                      className="input"
                      value={editData.status}
                      onChange={(e) =>
                        setEditData({ ...editData, status: e.target.value })
                      }
                    >
                      <option>Pending</option>
                      <option>Done</option>
                    </select>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setMode(null)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveEdit}
                    className="btn-primary"
                  >
                    Save
                  </button>
                </div>
              </>
            )}

            {/* DELETE MODE */}
            {mode === "delete" && (
              <>
                <h2 className="text-lg font-bold text-red-600 mb-3">
                  Delete Project?
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  This action cannot be undone.
                </p>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setMode(null)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={remove}
                    className="px-4 py-2 rounded-lg text-sm
                               bg-red-600 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/* DETAIL ROW */
function Detail({ label, value }) {
  if (!value) return null;
  return (
    <p className="text-sm text-slate-700 dark:text-slate-300 mb-1">
      <span className="font-medium">{label}:</span> {value}
    </p>
  );
}
