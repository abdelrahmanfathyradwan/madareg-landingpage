const services = [
  {
    title: "حلقات تحفيظ القرآن",
    description: "حلقات يومية منتظمة لحفظ القرآن الكريم بإشراف معلمين متخصصين",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    title: "مراجعة وتثبيت",
    description: "برنامج مراجعة منهجي لتثبيت المحفوظ وضمان عدم نسيانه",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: "أحكام التجويد",
    description: "تعليم أحكام التجويد نظرياً وتطبيقياً لإتقان التلاوة",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
      </svg>
    ),
  },
  {
    title: "برامج تربوية",
    description: "أنشطة تربوية مصاحبة تعزز القيم الإسلامية والسلوك الإيجابي",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "متابعة يومية",
    description: "تقارير ومتابعة مستمرة مع ولي الأمر لضمان تقدّم الطالب",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: "أنشطة إيمانية وسلوكية",
    description: "فعاليات متنوعة تغرس حب القرآن والأخلاق الحميدة في نفوس الطلاب",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

export default function WhatWeOffer() {
  return (
    <section id="services" className="py-24 md:py-28 bg-white">
      <div className="section-container">
        {/* Section Header */}
        <div className="animate-fade-up text-center mb-16 space-y-4">
          <h2 className="section-title">ماذا نقدّم في الدورة</h2>
          <div className="w-16 h-1 bg-[#1a6b3c] rounded-full mx-auto" />
          <p className="section-subtitle">
            برنامج متكامل يشمل الحفظ والتجويد والتربية الإيمانية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex items-start gap-5 p-6 rounded-2xl border border-[#e8ece9] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#1a6b3c]/20 hover:shadow-[0_16px_40px_-10px_rgba(26,107,60,0.12)] animate-fade-up delay-${(index % 3 + 1) * 100}`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#f0faf4] flex items-center justify-center flex-shrink-0 mt-1">
                {service.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-[1.0625rem] font-bold text-[#1a2e1a]">
                  {service.title}
                </h3>
                <p className="text-[#5a5a5a] leading-[1.8] text-[0.9375rem]">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
