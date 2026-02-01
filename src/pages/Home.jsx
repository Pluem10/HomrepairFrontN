import React from "react";
import { apiFetch } from "../lib/api";
import ServiceCard from "../components/ServiceCard";

export default function Home() {
  const [services, setServices] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [q, setQ] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await apiFetch("/api/services");
        setServices(data.data || []);
      } catch (e) {
        setError(e.message || "โหลดข้อมูลไม่สำเร็จ");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = React.useMemo(() => {
    if (!q.trim()) return services;
    return services.filter((s) =>
      String(s?.name || s?.title || "")
        .toLowerCase()
        .includes(q.toLowerCase())
    );
  }, [services, q]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-emerald-950 text-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="rounded-3xl bg-slate-900/80 border border-emerald-900 p-6 sm:p-8 shadow-lg">
          <span className="inline-block rounded-full bg-emerald-900 text-emerald-300 px-4 py-1 text-sm font-medium">
            ระบบจองคิวช่างซ่อมแซมที่พัก
          </span>

          <h1 className="mt-4 text-3xl font-extrabold text-white">
            บริการซ่อมแซมทั้งหมด
          </h1>
          <p className="mt-2 text-emerald-200">
            เลือกบริการที่ต้องการ แล้วกดจองคิวได้ทันที
          </p>

          {/* Search */}
          <div className="mt-6 max-w-md">
            <label className="block text-sm text-emerald-300">
              ค้นหาบริการ
            </label>
            <input
              className="mt-2 w-full rounded-xl bg-slate-800 border border-emerald-800
                         text-white px-4 py-3 placeholder:text-emerald-500
                         focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="เช่น แอร์, ไฟฟ้า, ประปา"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-6 rounded-2xl bg-slate-900 border border-emerald-900 p-4 text-emerald-300">
            กำลังโหลดบริการ...
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="mt-6 rounded-2xl bg-red-900/40 border border-red-700 p-4 text-red-200">
            {error}
          </div>
        )}

        {/* Services */}
        {!loading && !error && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="mt-6 rounded-2xl bg-slate-900 border border-emerald-900 p-6 text-emerald-300">
            ไม่พบบริการที่ตรงกับคำค้นหา
          </div>
        )}
      </div>
    </div>
  );
}
