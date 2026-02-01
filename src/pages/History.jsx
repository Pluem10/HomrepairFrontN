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

export default function History() {
  const { token, user } = useAuth();
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        const userId = user?.id; // กัน user ยังไม่มา
        if (!userId) return;

        const res = await apiFetch(`/api/bookings/${userId}`, { token });
        setData(res.data || []);
      } catch (e) {
        setError(e.message || "โหลดข้อมูลไม่สำเร็จ");
      } finally {
        setLoading(false);
      }
    })();
  }, [token, user?.id]);

  const pageBg =
    "min-h-screen bg-gradient-to-b from-slate-900 to-emerald-950 text-gray-100";
  const card =
    "rounded-3xl bg-slate-900/80 border border-emerald-900 shadow-lg";

  if (loading)
    return (
      <div className={pageBg}>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className={`${card} p-5 text-emerald-300`}>กำลังโหลด...</div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className={pageBg}>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="rounded-2xl bg-red-900/40 border border-red-700 p-5 text-red-200">
            {error}
          </div>
        </div>
      </div>
    );

  return (
    <div className={pageBg}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className={`${card} p-6 sm:p-8`}>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-800 px-4 py-1 text-sm font-semibold text-emerald-200">
            ประวัติการจอง
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white">
            รายการจองของคุณ
          </h1>
          <p className="mt-2 text-emerald-200">
            ดูวัน-เวลานัดหมาย สถานะ และรายละเอียดที่อยู่
          </p>
        </div>

        {/* Body */}
        {data.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-slate-900 border border-emerald-900 p-6 text-emerald-300">
            ยังไม่มีการจอง
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {data.map((b) => (
              <div
                key={b._id}
                className="rounded-3xl bg-slate-900 border border-emerald-900 p-5
                           hover:border-emerald-600 hover:shadow-emerald-900/30 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-lg font-bold text-white line-clamp-1">
                      {b.serviceId?.name || "บริการ"}
                    </div>

                    <div className="mt-2 space-y-1 text-sm text-emerald-200/80">
                      <div>
                        <span className="text-emerald-300">นัด:</span>{" "}
                        {fmt(b.appointmentAt)}
                      </div>
                      <div className="line-clamp-2">
                        <span className="text-emerald-300">ที่อยู่:</span>{" "}
                        {b.address}
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-emerald-800 bg-emerald-950/70 px-3 py-1 text-sm font-semibold text-emerald-200">
                    {b.status || "pending"}
                  </span>
                </div>

                {b.note && (
                  <div className="mt-3 text-sm text-emerald-200/80">
                    <span className="text-emerald-300">หมายเหตุ:</span> {b.note}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
