import React, { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-5 py-20"
      style={{
        background: 'radial-gradient(ellipse at 50% 40%, #0a0a2a 0%, #050510 100%)',
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse delay-2000"></div>
        
        {/* Particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: `rgba(255,255,255,${Math.random() * 0.4})`,
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 8}s ease-in-out infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* ===== LEFT SIDE - TEXT ===== */}
          <div 
            className="flex-1 text-center lg:text-left"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            {/* Glowing Badge */}
            <div className="inline-block mb-5 lg:mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-70"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 rounded-full px-5 py-1.5">
                  <span className="text-white font-bold text-xs tracking-wider flex items-center gap-2">
                    <span>⚡</span>
                    FULL STACK DEVELOPER
                    <span>⚡</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Hello Text */}
            <p className="text-blue-400 text-lg mb-2 font-medium">
              Hello! I'm
            </p>

            {/* Name - EK HI LINE MEIN */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-5">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent whitespace-nowrap">
                Uzair Naveed Ahmad
              </span>
            </h1>

            {/* Gold Divider */}
            <div className="flex justify-center lg:justify-start gap-2 mb-5">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent to-amber-500 rounded-full"></div>
              <div className="w-8 h-1 bg-amber-500 rounded-full"></div>
              <div className="w-16 h-1 bg-gradient-to-l from-transparent to-amber-500 rounded-full"></div>
            </div>

            {/* Title */}
            <p className="text-gray-300 text-lg mb-6 max-w-lg mx-auto lg:mx-0">
              React Native & Full Stack Developer | Creator of SuperviseMe
            </p>

            {/* Tech Stack Icons */}
            <div className="flex justify-center lg:justify-start gap-3 mb-8 flex-wrap">
              {['📱 React Native', '⚛️ React JS', '🚀 Spring Boot', '💚 Node.js'].map((item, i) => (
                <div key={i} className="px-3 py-1.5 bg-white/5 rounded-full text-sm text-gray-300 border border-white/10">
                  {item}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
              <button
                onClick={scrollToProjects}
                className="group relative px-7 py-3 rounded-full font-semibold overflow-hidden transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 rounded-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center gap-2 text-white">
                  View My Work
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
              
              <button
                onClick={scrollToContact}
                className="px-7 py-3 rounded-full font-semibold transition-all duration-300 bg-transparent border-2 border-white/20 hover:border-white/40 text-white hover:scale-105"
              >
                Get In Touch
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10 justify-center lg:justify-start">
              {[
                { value: "3+", label: "Years Experience" },
                { value: "15+", label: "Projects" },
                { value: "20+", label: "Happy Clients" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== RIGHT SIDE - PREMIUM PROFILE IMAGE ===== */}
          <div 
            className="flex-1 flex justify-center"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(40px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
            }}
          >
            <div className="relative group">
              {/* Animated Rings */}
              <div className="absolute -inset-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 rounded-full border-2 border-blue-500/50 animate-ping"></div>
                <div className="absolute inset-0 rounded-full border-2 border-purple-500/50 animate-ping delay-300"></div>
              </div>

              {/* Glow Behind Image */}
              <div className="absolute -inset-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
              
              {/* Main Image Circle */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl">
                {/* Rotating Gradient Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow opacity-50"></div>
                
                {/* Image Container */}
                <div className="absolute inset-[3px] rounded-full overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
                  <img
                    src="/profile.jpeg"
                    alt="Uzair Naveed Ahmad"
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    style={{
                      objectPosition: "center 30%",
                    }}
                  />
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Floating Tech Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg animate-float-slow">
                <span className="text-2xl">⚛️</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg animate-float-slow delay-300">
                <span className="text-2xl">📱</span>
              </div>
              <div className="absolute top-1/2 -right-6 w-10 h-10 bg-gradient-to-r from-pink-600 to-pink-700 rounded-xl flex items-center justify-center shadow-lg animate-float-slow delay-600">
                <span className="text-xl">🚀</span>
              </div>
            </div>
          </div>
          
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-1">
            <span className="text-gray-500 text-xs">SCROLL</span>
            <div className="w-5 h-8 rounded-full border-2 border-gray-600 flex justify-center">
              <div className="w-1 h-2 bg-gray-600 rounded-full mt-1 animate-scroll"></div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            25% { transform: translateY(-15px) translateX(8px); }
            75% { transform: translateY(15px) translateX(-8px); }
          }
          
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(10deg); }
          }
          
          @keyframes bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(8px); }
          }
          
          @keyframes scroll {
            0% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(6px); }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          .animate-float-slow {
            animation: float-slow 4s ease-in-out infinite;
          }
          
          .animate-bounce {
            animation: bounce 2s ease-in-out infinite;
          }
          
          .animate-scroll {
            animation: scroll 1.5s ease-in-out infinite;
          }
          
          .animate-spin-slow {
            animation: spin-slow 4s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;