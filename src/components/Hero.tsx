export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#FAF8F4]"
    >
      {/* --- WARM LIGHT ATMOSPHERE & CINEMATIC LIGHTING --- */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Soft Warm Ivory Glow Top Right */}
        <div className="absolute -top-[10%] -right-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.06)_0%,rgba(0,0,0,0)_70%)] blur-[80px]" />
        
        {/* Soft Emerald Glow Bottom Left */}
        <div className="absolute -bottom-[20%] -left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-[radial-gradient(circle,rgba(31,77,61,0.05)_0%,rgba(0,0,0,0)_70%)] blur-[100px]" />
        
        {/* Subtle Editorial Paper Grain */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      <div className="section-container w-full relative z-10 py-32 lg:py-20 mt-12 lg:mt-0">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-center min-h-[85vh]">
          
          {/* --- RIGHT SIDE: DOMINANT EDITORIAL CONTENT --- */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-12 text-right relative z-20">
            
            {/* Typography Group */}
            <div className="space-y-8">
              {/* Main Headline */}
              <h1 className="animate-fade-up text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black text-[#1F2937] leading-[1.3] tracking-tight">
                الدورة الصيفية
                <br />
                <span className="block mt-4 text-transparent bg-clip-text bg-gradient-to-l from-[#C8A96B] via-[#B9975B] to-[#C8A96B] pb-2">
                  لتحفيظ القرآن الكريم
                </span>
              </h1>
              
              {/* Supporting Text */}
              <p className="animate-fade-up delay-100 text-xl sm:text-2xl text-[#2B2B2B] leading-[2.2] font-medium max-w-2xl border-r-4 border-[#1F4D3D]/80 pr-6 py-2">
                داخل بيئة تربوية آمنة
                <br />
                <span className="text-[#4B5563]">تساعد الأبناء على الحفظ والانضباط وبناء القيم</span>
              </p>
            </div>

            {/* Premium CTA Area */}
            <div className="animate-fade-up delay-200 flex flex-col space-y-5">
              <a
                href="#registration"
                className="group relative inline-flex items-center justify-center gap-4 px-12 py-5 bg-gradient-to-r from-[#1F4D3D] to-[#163A2E] text-white text-xl font-bold rounded-2xl overflow-hidden shadow-[0_15px_40px_-10px_rgba(31,77,61,0.5)] transition-all duration-500 hover:-translate-y-1 w-full sm:w-auto ring-1 ring-[#1F4D3D]/10 hover:ring-[#1F4D3D]/30 self-start"
              >
                {/* Inner Bevel & Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                سجّل الآن
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rotate-180 transform group-hover:-translate-x-1.5 transition-transform duration-500"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              {/* Secondary Info */}
              <div className="flex items-center gap-3 text-[#4B5563] px-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span className="text-sm font-semibold tracking-wide">التسجيل متاح من سن 9 سنوات فما فوق</span>
              </div>
            </div>

            {/* Horizontal Trust Indicators */}
            <div className="animate-fade-up delay-300 pt-8 mt-4 border-t border-[#1F2937]/5">
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
                
                <div className="flex items-center gap-3 group cursor-default">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#1F4D3D]/10 flex items-center justify-center transition-colors group-hover:bg-[#F8F6F2] shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <span className="text-[#1F2937] font-bold text-sm">متابعة مستمرة</span>
                </div>

                <div className="flex items-center gap-3 group cursor-default">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#1F4D3D]/10 flex items-center justify-center transition-colors group-hover:bg-[#F8F6F2] shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  </div>
                  <span className="text-[#1F2937] font-bold text-sm">معلمون مؤهلون</span>
                </div>

                <div className="flex items-center gap-3 group cursor-default">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#1F4D3D]/10 flex items-center justify-center transition-colors group-hover:bg-[#F8F6F2] shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  </div>
                  <span className="text-[#1F2937] font-bold text-sm">بيئة تربوية آمنة</span>
                </div>

              </div>
            </div>

          </div>

          {/* --- LEFT SIDE: ART DIRECTED VISUAL COMPOSITION --- */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center animate-fade-in delay-400 mt-16 lg:mt-0">
            
            {/* Main Cinematic Frame - Light Theme */}
            <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(31,77,61,0.15)] border-[0.5px] border-[#1F4D3D]/10 group transform transition-transform duration-[2s] hover:-translate-y-2 bg-[#F8F6F2]">
              
              {/* Image with extreme slow scale */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[4s] ease-out group-hover:scale-110"
                style={{ backgroundImage: "url('/herobackground.jpg')" }}
              />
              
              {/* Soft Cinematic Lighting Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F4] via-[#FAF8F4]/10 to-transparent opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#C8A96B]/10 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(250,248,244,0.7)] pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/40 rounded-3xl pointer-events-none" />
            </div>

            {/* Profound Ambient Backlighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-[radial-gradient(circle,rgba(200,169,107,0.1)_0%,rgba(0,0,0,0)_70%)] blur-[80px] rounded-full -z-10 animate-pulse" style={{ animationDuration: '5s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] aspect-square bg-[radial-gradient(circle,rgba(31,77,61,0.08)_0%,rgba(0,0,0,0)_70%)] blur-[100px] rounded-full -z-10 animate-pulse" style={{ animationDuration: '7s' }} />
            
          </div>

        </div>
      </div>
    </section>
  );
}
