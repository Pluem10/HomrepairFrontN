import React from "react";
import { apiFetch } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";

function fmt(dt) {
  try {
    return new Date(dt).toLocaleString();
  } catch {
    return dt;
  }
}

const STATUSES = ["รอรับงาน", "ยืนยันแล้ว", "กำลังดำเนินการ", "เสร็จสิ้น", "ยกเลิก"];

function statusMeta(status) {
  switch (status) {
    case "pending":
      return { label: "รอรับงาน", cls: "bg-amber-950/70 border-amber-800 text-amber-200" };
    case "confirmed":
      return { label: "ยืนยันแล้วว", cls: "bg-sky-950/70 border-sky-800 text-sky-200" };
    case "in_progress":
      return { label: "กำลังดำเนินการ", cls: "bg-indigo-950/70 border-indigo-800 text-indigo-200" };
    case "completed":
      return { label: "เสร็จสิ้น", cls: "bg-emerald-950/70 border-emerald-800 text-emerald-200" };
    case "cancelled":
      return { label: "ยกเลิก", cls: "bg-rose-950/70 border-rose-800 text-rose-200" };
    default:
      return { label: status || "unknown", cls: "bg-slate-900 border-slate-700 text-slate-200" };
  }
}

export default function AdminBookings() {
  const { token } = useAuth();
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const res = await apiFetch("/api/bookings", { token });
      setData(res.data || []);
    } catch (e) {
      setError(e.message || "โหลดข้อมูลไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    try {
      await apiFetch(`/api/bookings/${id}/status`, {
        method: "PATCH",
        token,
        body: { status },
      });
      await load();
    } catch (e) {
      alert(e.message);
    }
  }

  const pageBg =
    "min-h-screen bg-gradient-to-b from-slate-900 to-emerald-950 text-gray-100";
  const headerCard =
    "rounded-3xl bg-slate-900/80 border border-emerald-900 shadow-lg";
  const card =
    "rounded-3xl bg-slate-900 border border-emerald-900 shadow-sm";
  const selectCls =
    "rounded-xl bg-slate-800 border border-emerald-900 text-white px-3 py-2 " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-500";

  if (loading)
    return (
      <div className={pageBg}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className={`${headerCard} p-5 text-emerald-300`}>กำลังโหลด...</div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className={pageBg}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="rounded-2xl bg-red-900/40 border border-red-700 p-5 text-red-200">
            {error}
          </div>
        </div>
      </div>
    );

  return (
    <div className={pageBg}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className={`${headerCard} p-6 sm:p-8`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-800 px-4 py-1 text-sm font-semibold text-emerald-200">
                แอดมิน
              </div>
              <h1 className="mt-4 text-3xl font-extrabold text-white">
                จัดการคิวการจอง
              </h1>
              <p className="mt-2 text-emerald-200">
                เปลี่ยนสถานะงานได้จาก dropdown ด้านขวา
              </p>
            </div>

            <button
              onClick={load}
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white
                         hover:bg-emerald-700 active:scale-[0.99] transition"
            >
              รีเฟรช
            </button>
          </div>
        </div>

        {/* List */}
        <div className="mt-6 space-y-4">
          {data.map((b) => {
            const meta = statusMeta(b.status);
            return (
              <div
                key={b._id}
                className={`${card} p-5 hover:border-emerald-600 hover:shadow-emerald-900/30 transition`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="text-lg font-bold text-white line-clamp-1">
                        {b.serviceId?.name || "บริการ"}
                      </div>
                      <span className="rounded-full border border-emerald-800 bg-emerald-950/70 px-3 py-1 text-sm font-semibold text-emerald-200">
                        ฿{b.serviceId?.price ?? "-"}
                      </span>

                      <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${meta.cls}`}>
                        {meta.label}
                      </span>
                    </div>

                    <div className="text-sm text-emerald-200/80">
                      <span className="text-emerald-300">ผู้จอง:</span>{" "}
                      {b.customerName} <span className="text-emerald-300">({b.phone})</span>
                    </div>

                    <div className="text-sm text-emerald-200/80">
                      <span className="text-emerald-300">นัด:</span> {fmt(b.appointmentAt)}
                    </div>

                    <div className="text-sm text-emerald-200/80 line-clamp-2">
                      <span className="text-emerald-300">ที่อยู่:</span> {b.address}
                    </div>

                    {b.note && (
                      <div className="text-sm text-emerald-200/80">
                        <span className="text-emerald-300">หมายเหตุ:</span> {b.note}
                      </div>
                    )}
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <span className="text-sm text-emerald-300">สถานะ:</span>
                    <select
                      className={selectCls}
                      value={b.status}
                      onChange={(e) => updateStatus(b._id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            );
          })}

          {data.length === 0 && (
            <div className="rounded-3xl bg-slate-900 border border-emerald-900 p-6 text-emerald-300">
              ยังไม่มีคิวการจอง
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
