export default function ServiceDetails({ service, onBack, onBook }) {
  return (
    <div className="min-h-screen bg-[#0a1628] pb-20 overflow-x-hidden">
      {/* Hero с параллаксом */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <div className="absolute inset-0 transform scale-110 animate-[parallax_20s_ease-in-out_infinite_alternate]">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/70 to-transparent"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        
        <button 
          onClick={onBack}
          className="absolute top-5 left-5 bg-white/10 backdrop-blur-md rounded-full p-3 text-amber-400 hover:text-amber-300 hover:bg-white/20 transition-all duration-300 border border-white/10 group hover:scale-110 hover:rotate-12"
        >
          <span className="group-hover:animate-pulse">←</span>
        </button>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 transform transition-all duration-700 animate-[slideUp_0.8s_ease-out_forwards]">
              <span className="text-5xl animate-[bounce_2s_ease-in-out_infinite]">{service.icon}</span>
              <div>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-white">{service.title}</h1>
                <p className="text-amber-400 font-semibold text-xl mt-1 animate-pulse">{service.price}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Контент */}
      <div className="max-w-3xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-[#0d1b2a]/90 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/5 transform transition-all duration-700 animate-[slideUp_0.8s_ease-out_0.3s_forwards]">
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600"></span>
              About
            </h2>
            <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-all duration-300">{service.fullDescription}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8 p-5 bg-white/5 rounded-xl border border-white/5 group hover:border-amber-500/20 transition-all duration-500">
            {[
              { label: "Time", value: service.time },
              { label: "Location", value: service.location },
              { label: "Category", value: service.category },
              { label: "Code", value: service.code, highlight: true }
            ].map((item, idx) => (
              <div key={idx} className="transform transition-all duration-300 hover:scale-105">
                <div className="text-xs text-white/30 uppercase tracking-wider">{item.label}</div>
                <div className={`font-medium mt-1 ${item.highlight ? 'text-amber-400 font-mono' : 'text-white'}`}>{item.value}</div>
              </div>
            ))}
          </div>
          
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-amber-400 mb-3 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600"></span>
              Options
            </h2>
            <div className="flex flex-wrap gap-2">
              {service.options.map((opt, idx) => (
                <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/10">
                  {opt}
                </span>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => onBook(service)}
            className="group relative w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-xl font-semibold text-lg overflow-hidden shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-500 hover:scale-[1.02]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300">
              Book Now
              <svg className="w-5 h-5 group-hover:translate-x-2 group-hover:scale-125 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -inset-full w-1/2 h-full bg-white/20 transform -skew-x-12 translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000"></div>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes parallax {
          0% { transform: scale(1.05) translateY(0); }
          100% { transform: scale(1.1) translateY(-20px); }
        }
        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}