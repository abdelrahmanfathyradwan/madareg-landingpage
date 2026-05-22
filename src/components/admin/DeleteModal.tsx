"use client";

interface DeleteModalProps {
  isOpen: boolean;
  studentName: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteModal({
  isOpen,
  studentName,
  onConfirm,
  onCancel,
  loading,
}: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-up border border-[#E8ECE9]">
        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        </div>

        <h3 className="text-xl font-bold text-[#1F2937] text-center mb-3">
          هل أنت متأكد؟
        </h3>
        <p className="text-[#6B7280] text-center mb-8 leading-relaxed">
          سيتم حذف تسجيل الطالب{" "}
          <span className="font-bold text-[#1F2937]">{studentName}</span>{" "}
          نهائياً. لا يمكن التراجع عن هذا الإجراء.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 px-6 py-3 rounded-2xl border border-[#E8ECE9] text-[#4B5563] font-bold text-sm hover:bg-[#F8F6F2] transition-colors disabled:opacity-50"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 px-6 py-3 rounded-2xl bg-[#DC2626] text-white font-bold text-sm hover:bg-[#B91C1C] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                جاري الحذف...
              </>
            ) : (
              "نعم، احذف"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
