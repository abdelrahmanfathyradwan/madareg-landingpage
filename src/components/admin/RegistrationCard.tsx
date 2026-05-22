"use client";

import StatusBadge from "./StatusBadge";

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

interface Props {
  registration: RegistrationData;
  onStatusChange: (id: string, status: string) => void;
  onDelete: (id: string, name: string) => void;
}

function formatArabicDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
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

export default function RegistrationCard({
  registration,
  onStatusChange,
  onDelete,
}: Props) {
  const statuses: Array<"جديد" | "تم التواصل" | "تم التسجيل"> = [
    "جديد",
    "تم التواصل",
    "تم التسجيل",
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E8ECE9] p-6 hover:border-[#1F4D3D]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#1F4D3D]/5 group">
      {/* Top Row: Name + Status */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1F4D3D] to-[#2D5A4A] flex items-center justify-center text-white font-bold text-lg shadow-sm flex-shrink-0">
            {registration.studentName.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-[#1F2937] text-base">{registration.studentName}</h3>
            <p className="text-xs text-[#9CA3AF] font-medium mt-0.5">{formatArabicDate(registration.createdAt)}</p>
          </div>
        </div>
        <StatusBadge status={registration.status} />
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FAF8F4] flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <div>
            <p className="text-[10px] text-[#9CA3AF] font-bold">العمر</p>
            <p className="text-sm font-bold text-[#1F2937]">{registration.studentAge} سنة</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FAF8F4] flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
          <div>
            <p className="text-[10px] text-[#9CA3AF] font-bold">الهاتف</p>
            <p className="text-sm font-bold text-[#1F2937] direction-ltr" dir="ltr">{registration.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 col-span-2">
          <div className="w-8 h-8 rounded-lg bg-[#FAF8F4] flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div>
            <p className="text-[10px] text-[#9CA3AF] font-bold">الموقع</p>
            <p className="text-sm font-bold text-[#1F2937]">{registration.location}</p>
          </div>
        </div>
      </div>

      {/* Notes */}
      {registration.notes && (
        <div className="mb-5 p-3.5 bg-[#FAF8F4] rounded-xl border border-[#F5F3EE]">
          <p className="text-xs text-[#9CA3AF] font-bold mb-1">ملاحظات</p>
          <p className="text-sm text-[#4B5563] leading-relaxed">{registration.notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-4 border-t border-[#F5F3EE]">
        {/* WhatsApp */}
        <a
          href={formatWhatsAppUrl(registration.phone)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3.5 py-2 bg-[#25D366]/10 text-[#128C7E] rounded-xl text-xs font-bold hover:bg-[#25D366]/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          واتساب
        </a>

        {/* Status Dropdown */}
        <select
          value={registration.status}
          onChange={(e) => onStatusChange(registration._id, e.target.value)}
          className="px-3 py-2 bg-[#FAF8F4] border border-[#E8ECE9] rounded-xl text-xs font-bold text-[#4B5563] cursor-pointer hover:border-[#1F4D3D]/30 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1F4D3D]/10"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Delete */}
        <button
          onClick={() => onDelete(registration._id, registration.studentName)}
          className="mr-auto p-2 text-[#9CA3AF] hover:text-[#DC2626] hover:bg-red-50 rounded-xl transition-colors"
          title="حذف"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
        </button>
      </div>
    </div>
  );
}
