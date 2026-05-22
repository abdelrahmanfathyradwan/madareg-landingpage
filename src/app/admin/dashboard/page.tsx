"use client";

import { useState, useEffect, useCallback } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import RegistrationCard from "@/components/admin/RegistrationCard";
import DeleteModal from "@/components/admin/DeleteModal";
import StatusBadge from "@/components/admin/StatusBadge";

interface RegistrationData {
  _id: string;
  studentName: string;
  studentAge: number;
  phone: string;
  location: string;
  notes?: string;
  status: "جديد" | "تم التواصل" | "تم التسجيل";
  createdAt: string;
}

function formatWhatsAppUrl(phone: string): string {
  let cleaned = phone.replace(/\s+/g, "").replace(/[^\d+]/g, "");
  if (cleaned.startsWith("01")) {
    cleaned = "2" + cleaned;
  } else if (cleaned.startsWith("+")) {
    cleaned = cleaned.substring(1);
  }
  return `https://wa.me/${cleaned}`;
}

export default function DashboardPage() {
  const [registrations, setRegistrations] = useState<RegistrationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  
  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [locations, setLocations] = useState<string[]>([]);
  const [locationFilter, setLocationFilter] = useState("");
  
  // Modal state
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: "", name: "" });
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchRegistrations = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (statusFilter) params.append("status", statusFilter);
      if (locationFilter) params.append("location", locationFilter);

      const res = await fetch(`/api/registrations?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        setRegistrations(data.data);
        setTotalCount(data.pagination.total);
        if (data.filters?.locations) {
          setLocations(data.filters.locations);
        }
      }
    } catch (error) {
      console.error("Failed to fetch registrations", error);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, locationFilter]);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    // Optimistic update
    setRegistrations((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status: newStatus as any } : r))
    );

    try {
      await fetch(`/api/registrations/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.error("Failed to update status", error);
      // Revert on error
      fetchRegistrations();
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/registrations/${deleteModal.id}`, {
        method: "DELETE",
      });
      
      if (res.ok) {
        setRegistrations((prev) => prev.filter((r) => r._id !== deleteModal.id));
        setTotalCount((prev) => prev - 1);
        setDeleteModal({ isOpen: false, id: "", name: "" });
      }
    } catch (error) {
      console.error("Failed to delete", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <AdminHeader />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-black text-[#1F2937] mb-2">التسجيلات</h2>
            <p className="text-[#6B7280] font-medium">إدارة ومتابعة طلبات التسجيل في الدورة الصيفية</p>
          </div>
          
          <div className="bg-white px-5 py-3 rounded-2xl border border-[#E8ECE9] shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F4] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div>
              <p className="text-xs text-[#9CA3AF] font-bold">إجمالي التسجيلات</p>
              <p className="text-2xl font-black text-[#1F2937]">{totalCount}</p>
            </div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#E8ECE9] shadow-sm mb-8 flex flex-col lg:flex-row gap-4 relative z-20">
          
          {/* Search */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <input
              type="text"
              placeholder="ابحث بالاسم، رقم الهاتف، أو الموقع..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#FAF8F4] border-none text-[#1F2937] text-sm rounded-xl block pr-12 pl-4 py-3 focus:ring-2 focus:ring-[#1F4D3D]/20 outline-none transition-shadow"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#FAF8F4] border-none text-[#4B5563] text-sm font-bold rounded-xl px-4 py-3 min-w-[140px] focus:ring-2 focus:ring-[#1F4D3D]/20 outline-none cursor-pointer"
            >
              <option value="">جميع الحالات</option>
              <option value="جديد">جديد</option>
              <option value="تم التواصل">تم التواصل</option>
              <option value="تم التسجيل">تم التسجيل</option>
            </select>

            {/* Location Filter */}
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="bg-[#FAF8F4] border-none text-[#4B5563] text-sm font-bold rounded-xl px-4 py-3 min-w-[140px] focus:ring-2 focus:ring-[#1F4D3D]/20 outline-none cursor-pointer"
            >
              <option value="">جميع المناطق</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#1F4D3D]/20 border-t-[#1F4D3D] rounded-full animate-spin mb-4" />
            <p className="text-[#9CA3AF] font-bold">جاري تحميل البيانات...</p>
          </div>
        ) : registrations.length === 0 ? (
          <div className="bg-white rounded-[2rem] border border-[#E8ECE9] p-16 flex flex-col items-center justify-center text-center shadow-sm">
            <div className="w-24 h-24 bg-[#FAF8F4] rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <h3 className="text-xl font-bold text-[#1F2937] mb-2">لا توجد تسجيلات</h3>
            <p className="text-[#6B7280]">لم يتم العثور على أي تسجيلات تطابق شروط البحث.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white rounded-3xl border border-[#E8ECE9] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-[#FAF8F4] border-b border-[#E8ECE9]">
                      <th className="px-6 py-4 text-[#4B5563] font-bold text-sm">اسم الطالب</th>
                      <th className="px-6 py-4 text-[#4B5563] font-bold text-sm w-24">العمر</th>
                      <th className="px-6 py-4 text-[#4B5563] font-bold text-sm">رقم الهاتف</th>
                      <th className="px-6 py-4 text-[#4B5563] font-bold text-sm">المنطقة</th>
                      <th className="px-6 py-4 text-[#4B5563] font-bold text-sm text-center w-32">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8ECE9]">
                    {registrations.map((reg) => (
                      <tr key={reg._id} className="hover:bg-[#FAF8F4]/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="font-bold text-[#1F2937]">{reg.studentName}</div>
                          <div className="text-xs text-[#9CA3AF] mt-1">
                            {new Date(reg.createdAt).toLocaleDateString("ar-EG")}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-[#1F2937]">{reg.studentAge}</td>
                        <td className="px-6 py-4">
                          <span className="font-bold text-[#1F2937] direction-ltr block w-fit" dir="ltr">
                            {reg.phone}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[#4B5563] font-medium">{reg.location}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-3">
                            <a
                              href={formatWhatsAppUrl(reg.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-[#25D366] hover:bg-[#25D366]/10 rounded-xl transition-colors"
                              title="مراسلة واتساب"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            </a>
                            <button
                              onClick={() => setDeleteModal({ isOpen: true, id: reg._id, name: reg.studentName })}
                              className="p-2 text-[#9CA3AF] hover:text-[#DC2626] hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                              title="حذف"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden grid gap-4 sm:grid-cols-2">
              {registrations.map((reg) => (
                <RegistrationCard
                  key={reg._id}
                  registration={reg}
                  onStatusChange={handleStatusChange}
                  onDelete={(id, name) => setDeleteModal({ isOpen: true, id, name })}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <DeleteModal
        isOpen={deleteModal.isOpen}
        studentName={deleteModal.name}
        loading={isDeleting}
        onCancel={() => setDeleteModal({ isOpen: false, id: "", name: "" })}
        onConfirm={handleDelete}
      />
    </>
  );
}
