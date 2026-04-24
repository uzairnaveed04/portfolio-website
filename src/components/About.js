// About.jsx - Premium Dashing Luxury Version
import React, { useEffect, useRef, useState } from 'react';
import { 
  Code, Database, Layout, Sparkles, Zap, Shield,
  User, Award, Rocket, Heart, TrendingUp,
  ChevronRight, Coffee, Briefcase, Crown, Diamond,
  Target, Globe, Cpu, Layers
} from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const sectionRef = useRef(null);

  const skills = [
    { icon: <Code size={24} />, title: "Frontend", items: ["React JS", "React Native", "Tailwind CSS"], color: "#3b82f6", gradient: "cyan" },
    { icon: <Database size={24} />, title: "Backend", items: ["Java Spring Boot", "Node.js", "Express"], color: "#8b5cf6", gradient: "purple" },
    { icon: <Zap size={24} />, title: "Mobile", items: ["iOS", "Android", "Cross-platform"], color: "#f59e0b", gradient: "amber" },
    { icon: <Shield size={24} />, title: "Architecture", items: ["Microservices", "Docker", "Kafka"], color: "#10b981", gradient: "emerald" },
    { icon: <Cpu size={24} />, title: "AI & ML", items: ["Machine Learning", "AI Concepts", "Data Analysis"], color: "#ec4899", gradient: "pink" },
    { icon: <Layers size={24} />, title: "Tools", items: ["Git", "CI/CD", "AWS"], color: "#06b6d4", gradient: "cyan" }
  ];

  const stats = [
    { icon: <Award size={28} />, value: "3+", label: "Years Experience", color: "#3b82f6" },
    { icon: <Briefcase size={28} />, value: "15+", label: "Projects", color: "#8b5cf6" },
    { icon: <Heart size={28} />, value: "20+", label: "Happy Clients", color: "#ec4899" },
    { icon: <TrendingUp size={28} />, value: "50+", label: "Contributions", color: "#f59e0b" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 px-4 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 20% 30%, #0a0a2a, #0a0a1a)',
      }}
    >
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-15 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse delay-2000"></div>
        
        {/* Floating Particles */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: `rgba(255,255,255,${Math.random() * 0.4})`,
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 5}s ease-in-out infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ===== LUXURY HEADER ===== */}
        <div className="text-center mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
          }}>
          {/* Crown Icon */}
          <div className="inline-flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full blur-xl opacity-60"></div>
              <div className="relative bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full p-3">
                <Crown size={28} className="text-white" />
              </div>
            </div>
          </div>

          {/* Glowing Badge */}
          <div className="inline-block mb-5">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 rounded-full px-6 py-2">
                <span className="text-white font-bold text-sm tracking-wider flex items-center gap-2">
                  <Diamond size={14} />
                  EXCLUSIVE INSIGHTS
                  <Diamond size={14} />
                </span>
              </div>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About
            </span>
            <span className="text-white"> Me</span>
          </h1>
          
          {/* Gold Divider */}
          <div className="flex justify-center gap-2 mb-5">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-amber-500 rounded-full"></div>
            <div className="w-8 h-1 bg-amber-500 rounded-full"></div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-amber-500 rounded-full"></div>
          </div>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Crafting digital excellence with passion and precision
          </p>
        </div>

        {/* ===== MAIN CONTENT - 2 COLUMN LUXURY LAYOUT ===== */}
        <div className="grid lg:grid-cols-2 gap-10 mb-20">
          
          {/* LEFT SIDE - Premium Profile Card */}
          <div
            className="relative group"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s'
            }}
          >
            {/* Glow Behind Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-800 overflow-hidden">
              {/* Header with Diagonal Pattern */}
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                
                <div className="relative flex items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">UN</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Uzair Naveed Ahmad</h2>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <p className="text-blue-200 font-medium">Full Stack Architect</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-4 px-8 py-6 border-b border-gray-800">
                {stats.slice(0,3).map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Bio Content */}
              <div className="px-8 py-8">
                <div className="flex gap-2 mb-5">
                  {['Bio', 'Journey', 'Vision'].map((tab, i) => (
                    <div key={i} className="px-4 py-1.5 bg-gray-800/50 rounded-full text-xs text-gray-300 font-medium border border-gray-700">
                      {tab}
                    </div>
                  ))}
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-4">
                  I'm a <span className="text-blue-400 font-semibold">Full Stack Developer</span> with 3+ years of experience building 
                  enterprise-grade applications that scale.
                </p>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  Specialized in <span className="text-purple-400">React Native</span>, <span className="text-purple-400">React JS</span>, 
                  and <span className="text-purple-400">Spring Boot</span> — delivering high-performance solutions for global clients.
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React Native', 'React JS', 'Spring Boot', 'Node.js', 'TypeScript', 'AWS'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-800 rounded-lg text-xs text-gray-300 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="w-full group relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl py-3.5 font-bold text-white overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Explore My Work
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Premium Skills Grid */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-white">Core Expertise</h3>
              <Globe size={20} className="text-blue-400" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="group relative"
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                  style={{
                    animation: isVisible ? `slideUp 0.5s ease-out ${index * 0.05}s both` : 'none'
                  }}
                >
                  {/* Glow Effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r from-${skill.gradient === 'cyan' ? 'cyan' : skill.gradient === 'purple' ? 'purple' : skill.gradient === 'amber' ? 'amber' : skill.gradient === 'emerald' ? 'emerald' : skill.gradient === 'pink' ? 'pink' : 'blue'}-500 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                  
                  <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div 
                        className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
                        style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}cc)`, boxShadow: `0 8px 20px ${skill.color}40` }}
                      >
                        {skill.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold text-lg mb-2">{skill.title}</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {skill.items.map((item, idx) => (
                            <span key={idx} className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded-lg">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== STATS SECTION ===== */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="group relative bg-gradient-to-br from-gray-900/80 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="inline-flex p-3 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: `linear-gradient(135deg, ${stat.color}, ${stat.color}cc)` }}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== QUOTE SECTION ===== */}
        <div
          className="text-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s'
          }}
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-900/50 backdrop-blur-sm rounded-2xl px-8 py-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <span className="text-6xl text-blue-400 opacity-50">"</span>
                <p className="text-gray-300 text-lg italic max-w-2xl">
                  Building technology that makes a difference — one line of code at a time.
                </p>
                <span className="text-6xl text-blue-400 opacity-50 self-end">"</span>
              </div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Coffee size={16} className="text-blue-400" />
                <span className="text-gray-500 text-sm">— Uzair Naveed</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            25% { transform: translateY(-10px) translateX(5px); }
            75% { transform: translateY(10px) translateX(-5px); }
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default About;