const features = [
  {
    title: "استثمار الإجازة الصيفية",
    description:
      "حوّل أوقات الفراغ إلى فرصة ذهبية لبناء علاقة متينة مع كتاب الله، بدلاً من ضياع الوقت فيما لا ينفع.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "بناء عادة الحفظ اليومي",
    description:
      "نساعد الطالب على تكوين عادة يومية منتظمة في حفظ القرآن، ليستمر عليها حتى بعد انتهاء الدورة.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
      </svg>
    ),
  },
  {
    title: "الانضباط والالتزام",
    description:
      "بيئة منظمة تعلّم الطالب الانضباط واحترام الوقت والالتزام بالمهام اليومية المطلوبة منه.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "المتابعة اليومية",
    description:
      "نظام متابعة دقيق يضمن تقدّم كل طالب في حفظه ومراجعته، مع تقارير دورية لولي الأمر.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    title: "البيئة التربوية الآمنة",
    description:
      "محاضن تربوية يشعر فيها الطالب بالأمان والاحترام، تغرس فيه القيم الإسلامية بأسلوب محبب.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "المعلمون المؤهلون",
    description:
      "نخبة من المعلمين المتخصصين في تحفيظ القرآن الكريم وأحكام التجويد، يجمعون بين العلم والخبرة التربوية.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a6b3c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function WhyProgram() {
  return (
    <section id="why-program" className="py-24 md:py-28" style={{ backgroundColor: "#fafbfc" }}>
      <div className="section-container">
        {/* Section Header */}
        <div className="animate-fade-up text-center mb-16 space-y-4">
          <h2 className="section-title">لماذا الدورة الصيفية؟</h2>
          <div className="w-16 h-1 bg-[#1a6b3c] rounded-full mx-auto" />
          <p className="section-subtitle">
            ست أسباب تجعل الدورة الصيفية فرصة لا تُعوَّض لأبنائك
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className={`card space-y-5 text-center animate-fade-up delay-${(index % 3 + 1) * 100}`}>
              <div className="w-16 h-16 rounded-2xl bg-[#f0faf4] flex items-center justify-center mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1a2e1a]">
                {feature.title}
              </h3>
              <p className="text-[#5a5a5a] leading-[1.9] text-[0.9375rem]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
