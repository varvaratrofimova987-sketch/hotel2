"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [subtitleDisplay, setSubtitleDisplay] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [particles, setParticles] = useState([]);
  
  const fullText = "Welcome to Mövenpick Grand";
  const subtitleText = "Scan QR code, choose a service, and get your request code";

  useEffect(() => {
    // Текстовая анимация
    let titleIndex = 0;
    const titleInterval = setInterval(() => {
      if (titleIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, titleIndex));
        titleIndex++;
      } else {
        clearInterval(titleInterval);
        let subIndex = 0;
        const subInterval = setInterval(() => {
          if (subIndex <= subtitleText.length) {
            setSubtitleDisplay(subtitleText.slice(0, subIndex));
            subIndex++;
          } else {
            clearInterval(subInterval);
            setIsComplete(true);
          }
        }, 30);
      }
    }, 70);

    // Генерация частиц
    const newParticles = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 10 + 5,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.3 + 0.1
      });
    }
    setParticles(newParticles);

    return () => clearInterval(titleInterval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Фон с параллаксом */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0d1b2a] to-[#0f1f2d] z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center scale-110 animate-[slowZoom_20s_ease-in-out_infinite_alternate]"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>

      {/* Частицы */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-amber-400/20 animate-[floatParticle_linear_infinite]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Золотые линии */}
      <div className="absolute top-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent animate-[expandLine_2s_ease-out_forwards]"></div>
      <div className="absolute bottom-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>

      {/* Декоративные круги */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-[pulseGlow_4s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-500/3 rounded-full blur-3xl animate-[pulseGlow_4s_ease-in-out_infinite_2s]"></div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        {/* Звёзды с эффектом взрыва */}
        <div className="flex justify-center gap-4 mb-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="relative">
              <svg 
                className="w-8 h-8 md:w-10 md:h-10 text-amber-400/90 drop-shadow-lg animate-[starExplode_0.8s_ease-out_forwards]" 
                style={{ animationDelay: `${i * 0.1 + 0.2}s`, opacity: 0 }}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2L13.5 8.5L20 9L15 13L16.5 19.5L12 16L7.5 19.5L9 13L4 9L10.5 8.5L12 2Z"/>
              </svg>
              <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl animate-[pulseRing_2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.2}s` }}></div>
            </div>
          ))}
        </div>

        {/* Заголовок с эффектом каллиграфии */}
        <div className="relative inline-block">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-amber-100/90 leading-tight" style={{ fontStyle: "italic" }}>
            {displayText.split('').map((char, idx) => (
              <span
                key={idx}
                className="inline-block opacity-0 animate-[letterReveal_0.08s_ease-out_forwards]"
                style={{ 
                  animationDelay: `${idx * 0.035}s`,
                  transformOrigin: "bottom"
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
            <span className={`inline-block w-0.5 h-10 md:h-14 bg-gradient-to-b from-amber-400 to-amber-500 ml-1 ${displayText.length < fullText.length ? 'animate-[cursorBlink_1s_step-end_infinite]' : 'hidden'}`}></span>
          </h1>
          
          {/* Подчёркивание с чернильным эффектом */}
          {displayText.length === fullText.length && (
            <div className="absolute -bottom-4 left-0 right-0">
              <svg className="w-full h-6" preserveAspectRatio="none" viewBox="0 0 400 15">
                <path 
                  d="M0 8 C50 14, 100 4, 150 10 C200 15, 250 5, 300 10 C350 13, 380 6, 400 9" 
                  stroke="#fbbf24" 
                  strokeWidth="1.5" 
                  fill="none" 
                  opacity="0.6"
                  className="animate-[drawInk_1.2s_ease-out_forwards]"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Подзаголовок */}
        <p className="mt-12 text-lg md:text-xl text-amber-100/60 max-w-2xl mx-auto leading-relaxed" style={{ fontStyle: "italic" }}>
          {subtitleDisplay.split('').map((char, idx) => (
            <span
              key={idx}
              className="inline-block opacity-0 animate-[letterReveal_0.05s_ease-out_forwards]"
              style={{ animationDelay: `${idx * 0.02 + 2.5}s` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>

        {/* Кнопки с эффектом 3D */}
        <div className={`mt-10 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-1000 ${isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button className="group relative px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-full overflow-hidden shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
              View Services
              <svg className="w-4 h-4 group-hover:translate-x-1 group-hover:scale-125 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -inset-full w-1/2 h-full bg-white/20 transform -skew-x-12 translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000"></div>
          </button>
          <button className="px-8 py-3 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1 backdrop-blur-sm">
            Learn More
          </button>
        </div>
      </div>

      {/* Скролл индикатор */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-[bounce_2s_ease-in-out_infinite]">
        <div className="flex flex-col items-center gap-2 text-white/30 text-xs tracking-widest uppercase">
          <span>Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </div>

      <style jsx>{`
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        @keyframes floatParticle {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate(-50px, -100px) rotate(360deg); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes expandLine {
          0% { transform: scaleX(0); opacity: 0; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes starExplode {
          0% { opacity: 0; transform: scale(0) rotate(-180deg); }
          60% { transform: scale(1.3) rotate(10deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes pulseRing {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes letterReveal {
          0% { opacity: 0; transform: translateY(20px) rotate(-3deg); }
          100% { opacity: 1; transform: translateY(0) rotate(0deg); }
        }
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes drawInk {
          0% { stroke-dashoffset: 400; opacity: 0; }
          100% { stroke-dashoffset: 0; opacity: 0.6; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }
      `}</style>
    </section>
  );
}