import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] hover:scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop")'
        }}
      ></div>
      <div className="absolute inset-0 bg-wedding-50/70 backdrop-blur-[1px]"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <p className="text-wedding-600 uppercase tracking-[0.2em] mb-4 text-sm md:text-base font-sans">
          Con la bendición de nuestros padres
        </p>
        
        <h1 className="font-script text-7xl md:text-9xl text-wedding-800 mb-6 drop-shadow-sm leading-tight p-4">
          Mildred <span className="text-5xl md:text-7xl text-wedding-500">&</span> Antonio
        </h1>

        <div className="flex items-center justify-center gap-4 text-wedding-700 font-serif text-lg md:text-2xl mt-8">
          <span className="border-t border-b border-wedding-400 py-2 px-6">Sábado</span>
          <span className="text-4xl md:text-5xl mx-2 font-medium">15</span>
          <span className="border-t border-b border-wedding-400 py-2 px-6">Noviembre</span>
        </div>
        
        <p className="mt-6 text-wedding-600 font-serif italic text-lg md:text-xl">
          2025
        </p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-wedding-400">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;