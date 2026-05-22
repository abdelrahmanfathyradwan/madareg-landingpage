"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hide the landing page navbar on admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "#hero" },
    { name: "من نحن", href: "#about" },
    { name: "مميزات الدورة", href: "#why-program" },
    { name: "التسجيل", href: "#registration" },
    { name: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-md border-b border-[#e8ece9] py-3 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)]"
          : "bg-transparent py-5 lg:py-6"
      }`}
    >
      <div className="section-container max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <Link href="#hero" className="relative flex items-center h-full z-50">
            <div className="relative w-36 h-14 lg:w-40 lg:h-16 rounded-3xl">
              <Image
                src="/logo.jfif"
                alt="مركز مدارج"
                fill
                className="object-contain object-right "
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[#1a2e1a] hover:text-[#1a6b3c] font-bold transition-colors text-[0.95rem] lg:text-base tracking-wide"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <Link
              href="#registration"
              className="bg-[#1a6b3c] text-white px-7 py-3 rounded-xl font-bold hover:bg-[#145530] transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-[0_4px_15px_rgba(26,107,60,0.2)] text-[0.95rem] lg:text-base"
            >
              سجّل الآن
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2 text-[#1a2e1a] z-50 transition-transform duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="القائمة الرئيسية"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 bg-white/95 backdrop-blur-lg z-40 transition-all duration-300 ease-in-out md:hidden ${
            isMobileMenuOpen
              ? "opacity-100 visible pointer-events-auto"
              : "opacity-0 invisible pointer-events-none"
          }`}
        >
          <div className={`flex flex-col items-center justify-center h-full gap-8 p-6 transition-transform duration-500 ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-8"
          }`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl text-[#1a2e1a] font-extrabold hover:text-[#1a6b3c] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#registration"
              className="mt-6 bg-[#1a6b3c] text-white px-8 py-4 rounded-2xl font-bold text-xl hover:bg-[#145530] transition-colors shadow-lg w-full text-center max-w-xs"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              سجّل الآن
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
