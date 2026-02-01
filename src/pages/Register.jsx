import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const pageBg =
    "min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 to-emerald-950 px-4 text-gray-100";

  const card =
    "w-full max-w-md rounded-3xl bg-slate-900/80 border border-emerald-900 shadow-lg p-8";

  const label = "block text-sm font-medium text-emerald-300";

  const inputClass =
    "mt-2 w-full rounded-xl bg-slate-800 border border-emerald-900 text-white " +
    "px-4 py-3 placeholder:text-emerald-500 " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500";

  function setField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await register(form);
      navigate("/login");
    } catch (e2) {
      setError(e2.message || "สมัครสมาชิกไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={pageBg}>
      <div className={card}>
       

        <h1 className="mt-4 text-3xl font-extrabold text-center text-white">
          สมัครสมาชิก
        </h1>
        <p className="mt-2 text-center text-emerald-200">
          กรอกข้อมูลเพื่อสร้างบัญชีใหม่
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <div>
            <label className={label}>ชื่อ-นามสกุล</label>
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="เช่น นาย นิติพล คลิกนิค"
              autoComplete="name"
            />
          </div>

          <div>
            <label className={label}>เบอร์โทรศัพท์</label>
            <input
              type="tel"
              className={inputClass}
              value={form.phone}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="เช่น 081-586-4542"
              autoComplete="tel"
              inputMode="numeric"
            />
          </div>

          <div>
            <label className={label}>
              อีเมล <span className="text-emerald-500">(ไม่ใส่ก็ได้)</span>
            </label>
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="เช่น you@example.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label className={label}>รหัสผ่าน</label>
            <input
              type="password"
              className={inputClass}
              value={form.password}
              onChange={(e) => setField("password", e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>

          {error && (
            <div className="rounded-2xl bg-red-900/40 border border-red-700 px-4 py-3 text-sm text-red-200">
              ❌ {error}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-2xl bg-emerald-600 py-3 text-white font-semibold
                       hover:bg-emerald-700 active:scale-[0.99] transition disabled:opacity-60"
          >
            {loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-emerald-200">
          มีบัญชีแล้ว?{" "}
          <Link className="text-emerald-300 font-semibold hover:underline" to="/login">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
    </div>
  );
}
