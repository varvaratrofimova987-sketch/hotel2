export default function SuccessScreen({ requestCode, service, onNewRequest }) {
  return (
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center p-4 overflow-hidden">
      {/* Частицы конфетти */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-[confetti_${Math.random() > 0.5 ? 'left' : 'right'}_${Math.random() * 5 + 3}s_linear_infinite]`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `-10px`,
              backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#FF8A5C', '#6C5CE7'][Math.floor(Math.random() * 7)],
              animationDelay: `${Math.random() * 3}s`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              transform: `rotate(${Math.random() * 360}deg)`,
              opacity: Math.random() * 0.6 + 0.4
            }}
          />
        ))}
      </div>

      <div className="max-w-md w-full bg-[#0d1b2a]/90 backdrop-blur-md rounded-2xl p-8 text-center border border-white/5 relative overflow-hidden transform transition-all duration-700 animate-[scaleIn_0.6s_ease-out_forwards]">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/5 rounded-full blur-2xl animate-[pulseGlow_3s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-500/5 rounded-full blur-2xl animate-[pulseGlow_3s_ease-in-out_infinite_1.5s]"></div>
        
        <div className="relative mb-6 transform transition-all duration-700 animate-[bounceIn_0.8s_ease-out_forwards]">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-500/30 to-amber-600/10 rounded-full flex items-center justify-center border-2 border-amber-500/40 shadow-xl shadow-amber-500/20 animate-pulse">
            <svg className="w-12 h-12 text-amber-400 animate-[spin_8s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17L4 12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-xs text-white font-bold animate-bounce">
            ✦
          </div>
        </div>
        
        <h1 className="text-3xl font-serif font-bold bg-gradient-to-r from-amber-100 to-amber-300 bg-clip-text text-transparent mb-2 animate-[gradientText_3s_ease-in-out_infinite]">
          Thank You!
        </h1>
        <p className="text-white/40 mb-8">Your request has been created successfully</p>
        
        <div className="relative bg-white/5 rounded-xl p-5 mb-6 border border-white/5 group hover:border-amber-500/30 transition-all duration-500">
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 px-3 bg-[#0d1b2a] text-xs text-amber-400/60 uppercase tracking-wider">
            Request Code
          </div>
          <p className="text-3xl font-mono font-bold text-amber-400 tracking-widest mt-1 group-hover:scale-105 transition-all duration-300">
            {requestCode}
          </p>
          <div className="mt-2 flex justify-center gap-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-amber-500/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-3 bg-white/5 rounded-lg p-3 mb-6 border border-white/5 group hover:border-amber-500/20 transition-all duration-500">
          <span className="text-2xl group-hover:scale-125 transition-all duration-500">{service.icon}</span>
          <span className="text-white/80 font-medium">{service.title}</span>
        </div>
        
        <div className="text-left space-y-3 mb-8">
          {[
            { icon: '📋', text: 'Please show this code to hotel staff' },
            { icon: '🏨', text: 'Contact reception desk for assistance' },
            { icon: '⏱️', text: 'Your request will be processed within 15 minutes' }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-all duration-300 group hover:scale-[1.02]">
              <span className="text-amber-400 flex-shrink-0 text-lg group-hover:animate-pulse">{item.icon}</span>
              <span className="text-white/40 text-sm group-hover:text-white/60 transition-all duration-300">{item.text}</span>
            </div>
          ))}
        </div>
        
        <button
          onClick={onNewRequest}
          className="group relative w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3.5 rounded-xl font-semibold overflow-hidden shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-500 hover:scale-[1.02]"
        >
          <span className="relative z-10 flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300">
            Make Another Request
            <svg className="w-4 h-4 group-hover:translate-x-2 group-hover:scale-125 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </button>
        
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"></div>
      </div>

      <style jsx>{`
        @keyframes confetti_left {
          0% { transform: translateY(0) rotate(0deg) translateX(0); }
          100% { transform: translateY(100vh) rotate(720deg) translateX(-200px); }
        }
        @keyframes confetti_right {
          0% { transform: translateY(0) rotate(0deg) translateX(0); }
          100% { transform: translateY(100vh) rotate(720deg) translateX(200px); }
        }
        @keyframes scaleIn {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { transform: scale(1.1); }
          70% { transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        @keyframes gradientText {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}