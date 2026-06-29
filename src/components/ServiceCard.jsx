export default function ServiceCard({ service, onClick }) {
  return (
    <div 
      className="group relative bg-[#0d1b2a]/80 backdrop-blur-xl rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-amber-500/40 transition-all duration-700 hover:-translate-y-4 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/20 perspective-500"
      onClick={() => onClick(service)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:via-amber-400/10 group-hover:to-amber-500/5 transition-all duration-700"></div>
      
      <div className="relative overflow-hidden h-56 group-hover:scale-105 transition-all duration-700">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md rounded-full p-2 border border-amber-500/20 group-hover:border-amber-500/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
          <span className="text-2xl group-hover:animate-pulse">{service.icon}</span>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent group-hover:h-1 transition-all duration-500"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-700"></div>
      </div>
      
      <div className="relative p-5 group-hover:bg-white/5 transition-all duration-500">
        <h3 className="font-serif font-bold text-xl text-amber-100 group-hover:text-amber-300 transition-colors duration-300">
          {service.title}
        </h3>
        <div className="w-12 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-700 mt-1"></div>
        <p className="text-amber-100/40 text-sm mt-3 leading-relaxed group-hover:text-amber-100/60 transition-all duration-300">{service.shortDescription}</p>
        
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5 group-hover:border-amber-500/20 transition-all duration-500">
          <div>
            <span className="text-white/30 text-xs uppercase tracking-wider">From</span>
            <div className="text-amber-400 font-bold text-lg group-hover:text-amber-300 transition-colors duration-300">{service.price}</div>
          </div>
          <button className="relative px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold rounded-full overflow-hidden shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 transition-all duration-500 hover:scale-110 group/btn">
            <span className="relative z-10 flex items-center gap-1 group-hover/btn:gap-2 transition-all duration-300">
              Choose
              <svg className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:scale-125 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
        <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-amber-500/10 group-hover:border-amber-500/50 transition-all duration-700 rounded-tr-2xl group-hover:scale-125"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-16 h-16 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-amber-500/10 group-hover:border-amber-500/50 transition-all duration-700 rounded-bl-2xl group-hover:scale-125"></div>
      </div>
    </div>
  );
}