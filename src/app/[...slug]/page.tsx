"use client";
import React, { useEffect } from "react";

export default function RedirectSlugPage() {
  useEffect(() => {
    // Efecto de parallax sutil en el mouse (mismo del HTML original, por si se añaden más elementos flotantes)
    const handleMouseMove = (e: MouseEvent) => {
      const crosses = document.querySelectorAll('.floating-cross');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      crosses.forEach((cross, index) => {
        const speed = (index + 1) * 0.5;
        (cross as HTMLElement).style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen text-white overflow-hidden font-sans"
      style={{
        background: "linear-gradient(-45deg, rgb(139, 197, 63) 50%, rgba(0, 102, 154) 50%)"
      }}
    >
      <div 
        className="text-[4rem] sm:text-[6rem] md:text-[8rem] font-bold tracking-tighter mb-4 leading-none text-center px-4" 
        style={{ textShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}
      >
        ¡NOS MUDAMOS!
      </div>

      <div className="text-lg sm:text-2xl font-light mb-4 opacity-90 tracking-wide text-center px-8">
        Hemos cambiado de URL, la nueva URL para el portal es:
      </div>

      <div className="text-base sm:text-xl font-normal mb-12 opacity-80 tracking-wide text-center px-8 font-semibold">
        http://cayredesarrollo:8091/
      </div>

      <a 
        href="http://cayredesarrollo:8091/" 
        className="bg-white/20 border-2 border-white/30 text-white px-8 py-3 text-base rounded-full cursor-pointer transition-all duration-300 hover:bg-white/30 hover:border-white/50 hover:-translate-y-1 inline-block backdrop-blur-md font-medium no-underline"
      >
        Ir al sitio
      </a>
    </div>
  );
}
