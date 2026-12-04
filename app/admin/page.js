"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const STATUSES = ["pending", "confirmed", "cancelled"];
const BADGE = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-slate-200 text-slate-600",
};

const prettyDate = (s) =>
  new Date(`${s}T00:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const prettyTime = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

const todayLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(null); // null = checking
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showPast, setShowPast] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [today, setToday] = useState(""); // set in the browser, not during build

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/appointments", { cache: "no-store" });
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    if (!res.ok) {
      setError("Could not load appointments.");
      setAuthed(true);
      return;
    }
    setRows(await res.json());
    setError("");
    setAuthed(true);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setToday(todayLocal());
  }, []);

  async function login(e) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setLoginError(data.error || "Could not sign in.");
      return;
    }
    setPassword("");
    load();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setRows([]);
    setAuthed(false);
  }

  async function setStatus(id, status) {
    setBusyId(id);
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusyId(null);
    if (res.ok) setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    else setError("Could not update that appointment.");
  }

  async function remove(id) {
    if (!window.confirm("Delete this appointment permanently?")) return;
    setBusyId(id);
    const res = await fetch(`/api/admin/appointments/${id}`, { method: "DELETE" });
    setBusyId(null);
    if (res.ok) setRows((r) => r.filter((x) => x.id !== id));
    else setError("Could not delete that appointment.");
  }

  const counts = useMemo(() => {
    const c = { all: rows.length };
    for (const s of STATUSES) c[s] = rows.filter((r) => r.status === s).length;
    return c;
  }, [rows]);

  const visible = useMemo(() => {
    return rows.filter(
      (r) => (filter === "all" || r.status === filter) && (showPast || !today || r.date >= today)
    );
  }, [rows, filter, showPast, today]);

  const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]";

  if (authed === null) {
    return <main className="grid min-h-screen place-items-center text-sm text-slate-500">Loading…</main>;
  }

  if (!authed) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
        <form onSubmit={login} className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-xl">
          <h1 className="text-xl font-medium tracking-tight text-slate-900">Dentora admin</h1>
          <label htmlFor="pw" className="mt-6 block text-xs font-medium text-slate-700">Password</label>
          <input
            id="pw"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2BA7C4] focus:outline-none focus:ring-2 focus:ring-[#2BA7C4]/30"
          />
          {loginError && <p role="alert" className="mt-2 text-xs text-red-600">{loginError}</p>}
          <button type="submit" className={`mt-5 w-full rounded-full bg-[#2BA7C4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2398b3] ${ring}`}>
            Sign in
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-medium tracking-tight text-slate-900">Appointments</h1>
        <div className="flex gap-2">
          <button type="button" onClick={load} className={`rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 ${ring}`}>
            Refresh
          </button>
          <button type="button" onClick={logout} className={`rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 ${ring}`}>
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-2 text-xs font-medium capitalize ${ring} ${filter === s ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
          >
            {s} ({counts[s]})
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-xs text-slate-600">
          <input type="checkbox" checked={showPast} onChange={(e) => setShowPast(e.target.checked)} />
          Include past dates
        </label>
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="border-b border-slate-200 text-xs text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">When</th>
              <th className="px-4 py-3 font-medium">Patient</th>
              <th className="px-4 py-3 font-medium">Treatment</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">No appointments to show.</td>
              </tr>
            )}
            {visible.map((r) => (
              <tr key={r.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-3">
                  <p className="font-medium text-slate-900">{prettyDate(r.date)}</p>
                  <p className="text-xs text-slate-500">{prettyTime(r.slot)}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{r.name}</p>
                  <a href={`tel:${r.phone}`} className="text-xs text-[#2398b3] hover:underline">{r.phone}</a>
                  {r.email && <p className="text-xs text-slate-500">{r.email}</p>}
                  {r.notes && <p className="mt-1 max-w-[18rem] text-xs text-slate-500">{r.notes}</p>}
                </td>
                <td className="px-4 py-3 text-slate-700">{r.service}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${BADGE[r.status] || BADGE.pending}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {r.status !== "confirmed" && (
                      <button type="button" disabled={busyId === r.id} onClick={() => setStatus(r.id, "confirmed")} className={`rounded-full bg-[#2BA7C4] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#2398b3] disabled:opacity-50 ${ring}`}>
                        Confirm
                      </button>
                    )}
                    {r.status !== "cancelled" && (
                      <button type="button" disabled={busyId === r.id} onClick={() => setStatus(r.id, "cancelled")} className={`rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 ${ring}`}>
                        Cancel
                      </button>
                    )}
                    {r.status === "cancelled" && (
                      <button type="button" disabled={busyId === r.id} onClick={() => setStatus(r.id, "pending")} className={`rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 ${ring}`}>
                        Reopen
                      </button>
                    )}
                    <button type="button" disabled={busyId === r.id} onClick={() => remove(r.id)} className={`rounded-full px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 ${ring}`}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}