"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["SUITES", "DINING", "SPA", "EXPERIENCES", "EVENTS"];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled
          ? "bg-[#0a1628]/95 backdrop-blur-2xl shadow-2xl shadow-amber-500/5"
          : "bg-[#0a1628]/70 backdrop-blur-xl shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Логотип с 3D эффектом */}
          <div className="flex items-center gap-3 group cursor-pointer perspective-500">
            <div className="relative transform transition-all duration-700 group-hover:rotate-y-12 group-hover:scale-110">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400/30 to-amber-600/10 rounded-full flex items-center justify-center border border-amber-500/30 shadow-lg shadow-amber-500/10 group-hover:shadow-amber-500/30 transition-all duration-500">
                <svg className="w-6 h-6 text-amber-400 animate-pulse" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L14 7H19L15 10.5L17 16L12 13L7 16L9 10.5L5 7H10L12 2Z" fill="#FFD700" stroke="#B8860B" strokeWidth="0.5"/>
                  <circle cx="12" cy="12" r="10" stroke="#FFD700" strokeWidth="0.5" fill="none"/>
                  <path d="M8 8L10 10M16 8L14 10" stroke="#B8860B" strokeWidth="0.8" strokeLinecap="round"/>
                  <circle cx="12" cy="11" r="1.5" fill="#B8860B"/>
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full animate-ping"></div>
            </div>
            <div className="transform transition-all duration-700 group-hover:translate-x-1">
              <div className="flex items-baseline gap-1">
                <span className="font-serif font-bold text-xl lg:text-2xl text-white tracking-wide bg-gradient-to-r from-white to-amber-100 bg-clip-text">
                  Mövenpick
                </span>
                <span className="font-serif font-light text-lg lg:text-xl text-amber-400 hidden sm:inline animate-pulse">
                  Grand
                </span>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-2 h-2 text-amber-400 fill-current animate-[twinkle_1.5s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.2}s` }} viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Навигация с эффектом волны */}
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item, idx) => (
              <a
                key={item}
                href="#"
                className="relative px-4 py-2 text-white/70 hover:text-amber-400 font-medium text-sm tracking-wider transition-all duration-300 group"
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="relative z-10">{item}</span>
                <span className={`absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent rounded-lg transition-all duration-500 ${hovered === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}></span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 group-hover:w-full transition-all duration-500 group-hover:shadow-lg group-hover:shadow-amber-500/50"></span>
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm ${hovered === idx ? 'opacity-100' : ''}`}></span>
              </a>
            ))}
          </nav>

          {/* Правая секция */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <div className="relative group">
                <a
                  href="/admin"
                  className="flex items-center gap-2 text-white/40 hover:text-amber-400 transition-all duration-300 text-sm font-medium group-hover:scale-105"
                >
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                  STAFF
                </a>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </div>

              <div className="w-px h-6 bg-white/10"></div>

              <div className="flex items-center gap-2 text-white/40 text-sm">
                <svg className="w-4 h-4 text-amber-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +41 22 123 4567
              </div>
            </div>

            {/* Кнопка с эффектом взрыва */}
            <button className="relative px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold rounded-full overflow-hidden shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-500 hover:scale-110 group">
              <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                Book Now
                <svg className="w-4 h-4 group-hover:translate-x-2 group-hover:scale-125 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-white/20 blur-2xl transform -rotate-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
              </div>
            </button>

            <button className="lg:hidden text-white/80 hover:text-white transition-colors duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent animate-[glowLine_3s_ease-in-out_infinite]"></div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.7); }
        }
        @keyframes glowLine {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .perspective-500 { perspective: 500px; }
      `}</style>
    </header>
  );
}