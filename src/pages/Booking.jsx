import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../lib/api";
import { useAuth } from "../contexts/AuthContext";

export default function Booking() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { token, user, isLoggedIn } = useAuth();

  const [service, setService] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  const [form, setForm] = React.useState({
    customerName: user?.name || "",
    phone: user?.phone || "",
    address: "",
    appointmentAt: "",
    note: "",
  });

  function setField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  React.useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await apiFetch("/api/services");
        const found = (data.data || []).find((s) => s._id === serviceId);
        if (!found) throw new Error("ไม่พบบริการนี้");
        setService(found);
      } catch (e) {
        setError(e.message || "โหลดข้อมูลไม่สำเร็จ");
      } finally {
        setLoading(false);
      }
    })();
  }, [serviceId]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!isLoggedIn) return navigate("/login");

    try {
      setError("");
      await apiFetch("/api/bookings", {
        method: "POST",
        token,
        body: { serviceId, ...form },
      });
      navigate("/history");
    } catch (e2) {
      setError(e2.message || "จองไม่สำเร็จ");
    }
  }

  const pageBg = "min-h-screen bg-gradient-to-b from-slate-900 to-emerald-950 text-gray-100";
  const card = "rounded-3xl bg-slate-900/80 border border-emerald-900 shadow-lg";
  const label = "block text-sm font-medium text-emerald-300";
  const input =
    "mt-2 w-full rounded-xl bg-slate-800 border border-emerald-900 text-white " +
    "px-4 py-3 placeholder:text-emerald-500 " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500";

  if (loading)
    return (
      <div className={pageBg}>
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className={`${card} p-5 text-emerald-300`}>กำลังโหลด...</div>
        </div>
      </div>
    );

  if (error && !service)
    return (
      <div className={pageBg}>
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="rounded-2xl bg-red-900/40 border border-red-700 p-5 text-red-200">
            {error}
          </div>
        </div>
      </div>
    );

  return (
    <div className={pageBg}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className={`${card} p-6 sm:p-8`}>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 border border-emerald-800 px-4 py-1 text-sm font-semibold text-emerald-200">
            จองคิวช่างซ่อมแซม
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white">จองบริการ</h1>
          <p className="mt-2 text-emerald-200">
            กรอกข้อมูลให้ครบ แล้วเลือกวัน-เวลานัดหมาย
          </p>
        </div>

        {/* Service summary */}
        <div className="mt-6 rounded-3xl bg-slate-900 border border-emerald-900 p-6 shadow-sm">
          <div className="text-sm text-emerald-300">บริการที่เลือก</div>
          <div className="mt-1 text-xl font-bold text-white">{service?.name}</div>
          <div className="mt-3 inline-flex items-center rounded-full bg-emerald-950/80 border border-emerald-900 px-3 py-1 text-emerald-200 text-sm">
            ราคา ฿{service?.price}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="mt-6">
          <div className="rounded-3xl bg-slate-900 border border-emerald-900 p-6 shadow-sm space-y-5">
            <div>
              <label className={label}>ชื่อผู้จอง</label>
              <input
                className={input}
                value={form.customerName}
                onChange={(e) => setField("customerName", e.target.value)}
                placeholder="เช่น สมชาย ใจดี"
              />
            </div>

            <div>
              <label className={label}>เบอร์โทร</label>
              <input
                className={input}
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="เช่น 0999999999"
              />
            </div>

            <div>
              <label className={label}>ที่อยู่</label>
              <textarea
                className={input}
                value={form.address}
                onChange={(e) => setField("address", e.target.value)}
                rows={3}
                placeholder="บ้านเลขที่ / อาคาร / ห้อง / ซอย / ถนน / จุดสังเกต"
              />
            </div>

            <div>
              <label className={label}>วัน-เวลานัดหมาย</label>
              <input
                type="datetime-local"
                className={input}
                value={form.appointmentAt}
                onChange={(e) => setField("appointmentAt", e.target.value)}
              />
              <p className="mt-2 text-xs text-emerald-400">
                ถ้าขึ้น error เรื่องเวลา ให้ลองเลือกเวลาอนาคต และ backend จะตรวจอีกที
              </p>
            </div>

            <div>
              <label className={label}>หมายเหตุ (ไม่ใส่ก็ได้)</label>
              <input
                className={input}
                value={form.note}
                onChange={(e) => setField("note", e.target.value)}
                placeholder="เช่น น้ำรั่วใต้ซิงค์ / แอร์ไม่เย็น / ไฟดับบางจุด"
              />
            </div>

            {error && (
              <div className="rounded-2xl bg-red-900/40 border border-red-700 px-4 py-3 text-sm text-red-200">
                ❌ {error}
              </div>
            )}

            <button
              className="w-full rounded-2xl bg-emerald-600 py-3 text-white font-semibold
                         hover:bg-emerald-700 active:scale-[0.99] transition"
            >
              ยืนยันการจอง
            </button>

            {!isLoggedIn && (
              <div className="text-center text-sm text-emerald-300">
                * ถ้ายังไม่ได้เข้าสู่ระบบ ระบบจะพาไปหน้า Login ก่อน
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
