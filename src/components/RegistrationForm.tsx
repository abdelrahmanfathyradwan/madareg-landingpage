"use client";

import { useState, FormEvent } from "react";

interface FormData {
  studentName: string;
  studentAge: string;
  phone: string;
  location: string;
  notes: string;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    studentName: "",
    studentAge: "",
    phone: "",
    location: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: formData.studentName,
          studentAge: Number(formData.studentAge),
          phone: formData.phone,
          location: formData.location,
          notes: formData.notes,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || "حدث خطأ أثناء التسجيل");
      }
    } catch {
      setError("حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section
        id="registration"
        className="py-24 md:py-28"
        style={{ backgroundColor: "#fafbfc" }}
      >
        <div className="section-container">
          <div className="animate-fade-up max-w-2xl mx-auto text-center">
            <div className="p-10 md:p-14 rounded-3xl bg-white border border-[#e8ece9] shadow-[0_8px_30px_rgba(0,0,0,0.04)] space-y-8">
              {/* Success Icon */}
              <div className="w-24 h-24 rounded-full bg-[#f0faf4] flex items-center justify-center mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1a6b3c"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>

              {/* Success Message */}
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1a2e1a]">
                  تم استلام طلب التسجيل بنجاح
                </h3>
                <p className="text-lg text-[#5a5a5a] leading-[1.9]">
                  وسيقوم فريق مركز مدارج بالتواصل معكم قريبًا
                  <br />
                  لتأكيد التسجيل وتزويدكم بكافة التفاصيل
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/201515676375"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-lg px-8 py-4"
                id="whatsapp-cta"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                تواصل معنا عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="registration"
      className="py-24 md:py-28"
      style={{ backgroundColor: "#fafbfc" }}
    >
      <div className="section-container">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="animate-fade-up text-center mb-12 space-y-4">
            <h2 className="section-title">سجّل الآن</h2>
            <div className="w-16 h-1 bg-[#1a6b3c] rounded-full mx-auto" />
            <p className="section-subtitle">
              سجّل ابنك في الدورة الصيفية لتحفيظ القرآن الكريم
            </p>
          </div>

          {/* Form Card */}
          <div className="animate-fade-up delay-200 p-8 md:p-10 rounded-3xl bg-white border border-[#e8ece9] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Student Name */}
              <div className="space-y-2">
                <label
                  htmlFor="studentName"
                  className="block text-base font-semibold text-[#1a2e1a]"
                >
                  اسم الطالب <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="أدخل اسم الطالب الكامل"
                  required
                  className="input-field"
                />
              </div>

              {/* Student Age */}
              <div className="space-y-2">
                <label
                  htmlFor="studentAge"
                  className="block text-base font-semibold text-[#1a2e1a]"
                >
                  عمر الطالب <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="studentAge"
                  name="studentAge"
                  value={formData.studentAge}
                  onChange={handleChange}
                  placeholder="٩ سنوات فما فوق"
                  required
                  min="9"
                  max="99"
                  className="input-field"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="block text-base font-semibold text-[#1a2e1a]"
                >
                  رقم الهاتف <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="أدخل رقم هاتف ولي الأمر"
                  required
                  className="input-field"
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label
                  htmlFor="location"
                  className="block text-base font-semibold text-[#1a2e1a]"
                >
                  المكان <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="المنطقة أو القرية"
                  required
                  className="input-field"
                />
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label
                  htmlFor="notes"
                  className="block text-base font-semibold text-[#1a2e1a]"
                >
                  ملاحظات{" "}
                  <span className="text-[#9ca3af] font-normal">(اختياري)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="هل لديك ملاحظات أو استفسارات؟"
                  rows={3}
                  className="textarea-field"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full text-lg py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                id="submit-registration"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    جارٍ الإرسال...
                  </span>
                ) : (
                  "إرسال طلب التسجيل"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
