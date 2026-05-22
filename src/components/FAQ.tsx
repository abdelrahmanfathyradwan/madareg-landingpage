"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "ما الأعمار المناسبة للالتحاق بالدورة؟",
    answer:
      "الدورة متاحة للطلاب من سن ٩ سنوات فما فوق. نرحب بجميع المستويات سواء كان الطالب مبتدئاً في الحفظ أو لديه حفظ سابق يرغب في مراجعته وتثبيته.",
  },
  {
    question: "هل توجد متابعة لولي الأمر؟",
    answer:
      "نعم، نوفّر نظام متابعة مستمر مع ولي الأمر يشمل تقارير دورية عن مستوى الطالب في الحفظ والمراجعة والسلوك. كما نتواصل مع ولي الأمر مباشرة في حال وجود أي ملاحظات.",
  },
  {
    question: "هل يوجد اختبار تحديد مستوى؟",
    answer:
      "نعم، يتم تقييم مستوى كل طالب عند بداية الدورة لتحديد نقطة الانطلاق المناسبة له، سواء في الحفظ الجديد أو المراجعة، لضمان تقدّمه بشكل مناسب لقدراته.",
  },
  {
    question: "هل التسجيل متاح الآن؟",
    answer:
      "نعم، التسجيل متاح حالياً. يمكنك تعبئة نموذج التسجيل أدناه وسيقوم فريق مركز مدارج بالتواصل معكم لتأكيد التسجيل وتزويدكم بكافة التفاصيل.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 md:py-28 bg-white">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="animate-fade-up text-center mb-16 space-y-4">
            <h2 className="section-title">الأسئلة الشائعة</h2>
            <div className="w-16 h-1 bg-[#1a6b3c] rounded-full mx-auto" />
            <p className="section-subtitle">
              إجابات على أكثر الأسئلة التي يطرحها أولياء الأمور
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className={`accordion-item animate-fade-up delay-${(index % 4 + 1) * 100}`}>
                <button
                  className="accordion-trigger"
                  onClick={() => toggleItem(index)}
                  aria-expanded={openIndex === index}
                  id={`faq-trigger-${index}`}
                >
                  <span>{item.question}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1a6b3c"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`accordion-icon ${
                      openIndex === index ? "open" : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div
                  className={`accordion-content ${
                    openIndex === index ? "open" : ""
                  }`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                >
                  <p className="text-[#5a5a5a] leading-[1.9]">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
