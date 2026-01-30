import { useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ------------------ MOCK DATA ------------------ */
const EVENTS = [
  {
    id: 1,
    title: "Sprint Planning",
    date: "2026-02-01",
    time: "10:00 AM – 11:00 AM",
    priority: "High",
    status: "Upcoming",
    type: "Meeting",
  },
  {
    id: 2,
    title: "UI Deadline",
    date: "2026-02-02",
    time: "All Day",
    priority: "High",
    status: "Overdue",
    type: "Deadline",
  },
  {
    id: 3,
    title: "Demo Presentation",
    date: "2026-02-03",
    time: "2:00 PM – 3:00 PM",
    priority: "Medium",
    status: "Completed",
    type: "Presentation",
  },
];

/* ------------------ MAIN PAGE ------------------ */
export default function Calendar() {
  const navigate = useNavigate();

  const [view, setView] = useState("Month");
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[2]);
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredEvents = EVENTS.filter((e) => {
    if (priorityFilter !== "All" && e.priority !== priorityFilter) return false;
    if (statusFilter !== "All" && e.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white
                    dark:from-slate-900 dark:to-slate-800 p-6">

      {/* ---------------- HEADER ---------------- */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </button>

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Calendar
          </h1>
        </div>

        <div className="flex gap-2">
          {["Month", "Week", "Day"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition
                ${
                  view === v
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* ---------------- FILTERS ---------------- */}
      <div className="flex flex-wrap gap-4 mb-6 text-white">
        <select
          className="input"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          className="input"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>Upcoming</option>
          <option>Ongoing</option>
          <option>Completed</option>
          <option>Overdue</option>
        </select>

        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          Add Event
        </button>
      </div>

      {/* ---------------- MAIN GRID ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* -------- EVENT LIST / CALENDAR -------- */}
        <div className="lg:col-span-3 card">
          <h2 className="font-semibold mb-4 text-white">{view} View</h2>

          <div className="space-y-3">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                className={`p-4 rounded-xl cursor-pointer transition
                            hover:scale-[1.01]
                            ${eventStyle(event)}`}
              >
                <div className="font-semibold">{event.title}</div>
                <div className="text-sm opacity-80">
                  {event.date} • {event.time}
                </div>
              </div>
            ))}

            {filteredEvents.length === 0 && (
              <p className="text-sm text-slate-500">
                No events match your filters.
              </p>
            )}
          </div>
        </div>

       {/* -------- EVENT DETAILS -------- */}
<div className="card border-l-4 border-blue-600 pl-6 text-white">
  <h2 className="font-semibold mb-4 text-white">
    Event Details
  </h2>

  {!selectedEvent ? (
    <p className="text-sm text-white/80">
      Select an event to see details
    </p>
  ) : (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-white">
        {selectedEvent.title}
      </h3>

      <Detail label="Date" value={selectedEvent.date} />
      <Detail label="Time" value={selectedEvent.time} />
      <Detail label="Priority" value={selectedEvent.priority} />
      <Detail label="Status" value={selectedEvent.status} />
      <Detail label="Type" value={selectedEvent.type} />

      <div className="flex gap-2 pt-3">
        <button className="btn-secondary text-white">
          Edit
        </button>
        <button className="btn-primary">
          Mark Completed
        </button>
      </div>
    </div>
  )}
</div>

      </div>

      {/* ---------------- TODAY AGENDA ---------------- */}
      <div className="card mt-6">
        <h2 className="font-semibold mb-1 text-slate-100">Today’s Agenda</h2>
        <p className="text-sm text-slate-100">
          {EVENTS.length} scheduled items today
        </p>
      </div>
    </div>
  );
}

/* ------------------ HELPERS ------------------ */

function Detail({ label, value }) {
  return (
    <div className="text-sm">
      <span className="font-medium">{label}:</span> {value}
    </div>
  );
}

function eventStyle(event) {
  if (event.status === "Completed")
    return "bg-green-100 text-green-800";
  if (event.status === "Overdue")
    return "bg-red-100 text-red-800";

  if (event.priority === "High")
    return "bg-blue-600 text-white";
  if (event.priority === "Medium")
    return "bg-blue-100 text-blue-800";

  return "bg-slate-100 text-slate-800";
}
