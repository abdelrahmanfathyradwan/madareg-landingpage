type StatusType = "جديد" | "تم التواصل" | "تم التسجيل";

const statusConfig: Record<StatusType, { bg: string; text: string; dot: string }> = {
  "جديد": {
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  "تم التواصل": {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  "تم التسجيل": {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
};

export default function StatusBadge({ status }: { status: StatusType }) {
  const config = statusConfig[status] || statusConfig["جديد"];

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${config.bg} ${config.text} transition-colors`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
}
