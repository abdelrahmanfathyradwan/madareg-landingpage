export default function About() {
  return (
    <section id="about" className="py-24 md:py-28 bg-white">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="animate-fade-up text-center mb-16 space-y-4">
            <h2 className="section-title">من نحن</h2>
            <div className="w-16 h-1 bg-[#1a6b3c] rounded-full mx-auto" />
            <p className="section-subtitle">
              مركز مدارج لتعليم القرآن الكريم — مكان يُبنى فيه الحفظ على أساس
              متين
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* رسالتنا */}
            <div className="card space-y-4 animate-fade-up delay-100">
              <div className="w-14 h-14 rounded-2xl bg-[#f0faf4] flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1a6b3c"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a2e1a]">رسالتنا</h3>
              <p className="text-[#5a5a5a] leading-[1.9]">
                تقديم تعليم قرآني متميز يجمع بين الإتقان في الحفظ والتلاوة
                وبناء الشخصية الإيمانية المتوازنة، في بيئة تربوية محفزة
                ومحاضن آمنة للأبناء.
              </p>
            </div>

            {/* رؤيتنا */}
            <div className="card space-y-4 animate-fade-up delay-200">
              <div className="w-14 h-14 rounded-2xl bg-[#fdf8e8] flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#b8860b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16 10-5.5 6L8 13.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a2e1a]">رؤيتنا</h3>
              <p className="text-[#5a5a5a] leading-[1.9]">
                أن يكون مركز مدارج مرجعاً موثوقاً في تعليم القرآن الكريم
                بالمنطقة، يُخرّج جيلاً حافظاً لكتاب الله ومتخلقاً بأخلاقه،
                قادراً على حمل الأمانة ونشر الخير.
              </p>
            </div>

            {/* المنهج التربوي - Full Width */}
            <div className="card space-y-4 md:col-span-2 animate-fade-up delay-300">
              <div className="w-14 h-14 rounded-2xl bg-[#f0faf4] flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1a6b3c"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a2e1a]">
                المنهج التربوي
              </h3>
              <p className="text-[#5a5a5a] leading-[1.9]">
                نعتمد منهجاً تربوياً شاملاً يدمج بين حفظ القرآن الكريم وفهم
                معانيه وتطبيق أحكام التجويد، مع الاهتمام بالجانب السلوكي
                والأخلاقي. نوفّر متابعة يومية مستمرة ونبني علاقة وثيقة مع ولي
                الأمر لضمان استمرارية الحفظ والمراجعة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
