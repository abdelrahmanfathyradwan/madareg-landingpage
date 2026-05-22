export default function Footer() {
  return (
    <footer className="py-12 bg-[#1a2e1a] text-white">
      <div className="section-container">
        <div className="text-center space-y-4">
          <h3 className="text-xl font-bold">
            مركز مدارج لتعليم القرآن الكريم
          </h3>
          <p className="text-white/60 text-sm flex items-center justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            قرية المسلمي
          </p>
          <div className="w-12 h-px bg-white/20 mx-auto" />
          <p className="text-white/40 text-sm">
            جميع الحقوق محفوظة © {new Date().getFullYear()} مركز مدارج
          </p>
        </div>
      </div>
    </footer>
  );
}
