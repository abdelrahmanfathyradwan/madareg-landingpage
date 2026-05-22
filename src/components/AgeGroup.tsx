export default function AgeGroup() {
  return (
    <section id="age-group" className="py-24 md:py-28" style={{ backgroundColor: "#fafbfc" }}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <div className="animate-fade-up text-center p-10 md:p-14 rounded-3xl bg-white border border-[#e8ece9] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_-10px_rgba(26,107,60,0.12)] transition-shadow duration-500">
            {/* Icon */}
            <div className="w-20 h-20 rounded-full bg-[#f0faf4] flex items-center justify-center mx-auto mb-8">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1a6b3c"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a2e1a] mb-4">
              الفئة العمرية المستهدفة
            </h2>

            {/* Age Badge */}
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#f0faf4] border border-[#1a6b3c]/15 mb-6">
              <span className="text-2xl md:text-3xl font-extrabold text-[#1a6b3c]">
                من سن ٩ سنوات فما فوق
              </span>
            </div>

            {/* Note */}
            <p className="text-[#5a5a5a] leading-[1.9] text-lg">
              التسجيل متاح للطلاب من سن التاسعة وما فوق.
              <br />
              نرحب بجميع المستويات سواء كان الطالب مبتدئاً أو لديه حفظ سابق.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
