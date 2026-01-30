import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import ProjectItem from "./ProjectItem";

const PAGE_SIZE = 10;

export default function ProjectList({ user, filter = "all", onStats }) {
  /* =========================
     STATE
     ========================= */

  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

  /* =========================
     REAL-TIME (query by uid only = no index; sort + paginate in memory)
     ========================= */

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setPage(0);

    const q = query(
      collection(db, "projects"),
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const sorted = [...data].sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() ?? a.createdAt ?? 0;
          const tb = b.createdAt?.toMillis?.() ?? b.createdAt ?? 0;
          return tb - ta;
        });

        setAllProjects(sorted);

        if (onStats) {
          const pending = sorted.filter((p) => p.status === "Pending").length;
          const done = sorted.filter((p) => p.status === "Done").length;
          onStats({ total: sorted.length, pending, done });
        }

        setLoading(false);
      },
      (err) => {
        setLoading(false);
        console.error("Firestore snapshot listener:", err);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const projects = allProjects.slice(0, (page + 1) * PAGE_SIZE);
  const hasNext = allProjects.length > (page + 1) * PAGE_SIZE;

  const loadMore = () => {
    if (!hasNext || loading) return;
    setPage((p) => p + 1);
  };

  /* =========================
     FILTER
     ========================= */

  const normalizedFilter = filter.toLowerCase();

  const filteredProjects =
    normalizedFilter === "all"
      ? projects
      : projects.filter(
          (p) => p.status?.toLowerCase() === normalizedFilter
        );

  /* =========================
     UI STATES
     ========================= */

  if (loading && projects.length === 0) {
    return <p className="text-slate-400 text-sm">Loading projects…</p>;
  }

  if (!loading && filteredProjects.length === 0) {
    return (
      <p className="text-slate-400 text-sm text-center py-8">
        No projects found.
      </p>
    );
  }

  /* =========================
     RENDER
     ========================= */

  return (
    <>
      <ul className="space-y-3">
        {filteredProjects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </ul>

      {hasNext && (
        <div className="flex justify-center mt-6">
          <button
            onClick={loadMore}
            disabled={loading}
            className="px-6 py-2 rounded-lg text-sm
                       bg-slate-200 dark:bg-slate-700
                       disabled:opacity-50"
          >
            {loading ? "Loading…" : "Load more"}
          </button>
        </div>
      )}
    </>
  );
}
