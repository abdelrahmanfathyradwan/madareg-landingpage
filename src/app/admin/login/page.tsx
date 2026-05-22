"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin/dashboard");
      } else {
        setError(data.message || "فشل تسجيل الدخول");
        setLoading(false);
      }
    } catch {
      setError("حدث خطأ في الاتصال");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[420px] animate-fade-up">
        {/* Logo/Icon */}
        <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-[#1F4D3D] to-[#2D5A4A] flex items-center justify-center shadow-lg shadow-[#1F4D3D]/20 border border-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-[#1F4D3D]/5 border border-[#E8ECE9] p-8 sm:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#1F2937] mb-2">تسجيل الدخول</h1>
            <p className="text-[#6B7280] text-sm">لوحة تحكم مركز مدارج</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold text-center animate-fade-in">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#4B5563] mb-2 px-1">اسم المستخدم</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    dir="ltr"
                    className="w-full bg-[#FAF8F4] border border-[#E8ECE9] text-[#1F2937] text-base rounded-2xl block pr-12 pl-4 py-3.5 focus:ring-2 focus:ring-[#1F4D3D]/20 focus:border-[#1F4D3D] transition-colors outline-none"
                    placeholder="admin"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#4B5563] mb-2 px-1">كلمة المرور</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    dir="ltr"
                    className="w-full bg-[#FAF8F4] border border-[#E8ECE9] text-[#1F2937] text-base rounded-2xl block pr-12 pl-4 py-3.5 focus:ring-2 focus:ring-[#1F4D3D]/20 focus:border-[#1F4D3D] transition-colors outline-none"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#1F4D3D] to-[#163A2E] text-white text-base font-bold rounded-2xl overflow-hidden shadow-lg shadow-[#1F4D3D]/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  جاري الدخول...
                </>
              ) : (
                "دخول"
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center text-[#9CA3AF] text-sm mt-8">
          هذه الصفحة مخصصة للإدارة فقط
        </p>
      </div>
    </div>
  );
}
