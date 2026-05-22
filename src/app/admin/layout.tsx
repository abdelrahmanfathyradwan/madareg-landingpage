"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Skip auth check on login page
    if (pathname === "/admin/login") {
      setChecking(false);
      return;
    }

    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/verify");
        if (!res.ok) {
          router.replace("/admin/login");
        } else {
          setChecking(false);
        }
      } catch {
        router.replace("/admin/login");
      }
    }
    checkAuth();
  }, [pathname, router]);

  // On login page, render immediately
  if (pathname === "/admin/login") {
    return (
      <div dir="rtl" className="min-h-screen bg-[#FAF8F4] font-[family-name:var(--font-cairo)]">
        {children}
      </div>
    );
  }

  // On other admin pages, show loading while checking auth
  if (checking) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#FAF8F4] font-[family-name:var(--font-cairo)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-[#1F4D3D]/20 border-t-[#1F4D3D] rounded-full animate-spin" />
          <p className="text-[#4B5563] font-semibold">جاري التحقق...</p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF8F4] font-[family-name:var(--font-cairo)]">
      {children}
    </div>
  );
}
