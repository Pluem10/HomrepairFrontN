import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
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

  async function onSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(phone, password);
      navigate("/");
    } catch (e2) {
      setError(e2.message || "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={pageBg}>
      <div className={card}>
        

        <h1 className="mt-4 text-3xl font-extrabold text-center text-white">
          เข้าสู่ระบบ
        </h1>
        <p className="mt-2 text-center text-emerald-200">
          เข้าสู่ระบบเพื่อจองคิวและดูประวัติการจอง
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <div>
            <label className={label}>เบอร์โทรศัพท์</label>
            <input
              className={inputClass}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="เช่น 081-586-4542"
            />
          </div>

          <div>
            <label className={label}>รหัสผ่าน</label>
            <input
              type="password"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-emerald-200">
          ยังไม่มีบัญชี?{" "}
          <Link
            className="text-emerald-300 font-semibold hover:underline"
            to="/register"
          >
            สมัครสมาชิก
          </Link>
        </p>
      </div>
    </div>
  );
}
