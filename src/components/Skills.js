// Skills.jsx - Professional Version (Client-Friendly)
import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  Globe, 
  Server, 
  Brain, 
  Cloud, 
  Database, 
  Shield, 
  GitBranch,
  Cpu,
  Zap,
  Layers,
  Code2,
  Sparkles,
  ChevronRight,
  Rocket,
  Award
} from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [animated, setAnimated] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  const skillCategories = {
    frontend: {
      icon: <Globe size={24} />,
      title: "Frontend & Mobile",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "React Native (Android & iOS)", level: 90, icon: <Smartphone size={18} />, description: "Cross-platform mobile apps" },
        { name: "React JS", level: 88, icon: <Globe size={18} />, description: "Modern web interfaces" },
        { name: "HTML5/CSS3/Tailwind", level: 85, icon: <Code2 size={18} />, description: "Responsive designs" },
        { name: "Redux/Context API", level: 82, icon: <Layers size={18} />, description: "State management" }
      ]
    },
    backend: {
      icon: <Server size={24} />,
      title: "Backend Development",
      color: "from-blue-600 to-blue-700",
      skills: [
        { name: "Java Spring Boot", level: 85, icon: <Server size={18} />, description: "Enterprise backend" },
        { name: "Node.js / Express", level: 88, icon: <Server size={18} />, description: "Scalable APIs" },
        { name: "REST API Design", level: 90, icon: <Code2 size={18} />, description: "Clean endpoints" },
        { name: "Microservices Architecture", level: 80, icon: <Layers size={18} />, description: "Distributed systems" }
      ]
    },
    database: {
      icon: <Database size={24} />,
      title: "Database & Cloud",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "MySQL / PostgreSQL", level: 85, icon: <Database size={18} />, description: "Relational databases" },
        { name: "Firebase", level: 82, icon: <Cloud size={18} />, description: "Real-time data" },
        { name: "MongoDB", level: 75, icon: <Database size={18} />, description: "NoSQL databases" },
        { name: "Redis", level: 70, icon: <Zap size={18} />, description: "Caching solutions" }
      ]
    },
    devops: {
      icon: <Cloud size={24} />,
      title: "DevOps & Tools",
      color: "from-blue-600 to-blue-700",
      skills: [
        { name: "Docker", level: 78, icon: <Cloud size={18} />, description: "Containerization" },
        { name: "Apache Kafka", level: 75, icon: <Zap size={18} />, description: "Event streaming" },
        { name: "Git & GitHub", level: 88, icon: <GitBranch size={18} />, description: "Version control" },
        { name: "CI/CD Pipelines", level: 72, icon: <Shield size={18} />, description: "Automated deployment" }
      ]
    },
    ai: {
      icon: <Brain size={24} />,
      title: "AI & Machine Learning",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "Machine Learning", level: 75, icon: <Brain size={18} />, description: "Predictive models" },
        { name: "AI Concepts", level: 78, icon: <Cpu size={18} />, description: "Neural networks" },
        { name: "Data Analysis", level: 70, icon: <Database size={18} />, description: "Data insights" },
        { name: "Python", level: 72, icon: <Code2 size={18} />, description: "Scripting & automation" }
      ]
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skills = Object.values(skillCategories).flatMap(cat => cat.skills);
            skills.forEach((_, index) => {
              setTimeout(() => {
                setAnimated(prev => ({ ...prev, [index]: true }));
              }, index * 80);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getSkillsToShow = () => {
    if (activeCategory === 'all') {
      return Object.entries(skillCategories);
    }
    return [[activeCategory, skillCategories[activeCategory]]];
  };

  const getProgressWidth = (level, index) => {
    return animated[index] ? level : 0;
  };

  let skillIndexCounter = 0;

  return (
    <section 
      ref={sectionRef}
      id="skills" 
      className="py-20 px-4 relative overflow-hidden"
      style={{
        background: '#ffffff'  // Clean white background
      }}
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center gap-2 justify-center mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-500"></div>
              <span className="text-blue-600 font-semibold tracking-wider flex items-center gap-2">
                MY EXPERTISE
              </span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 mt-4 max-w-md mx-auto text-lg">
            Technologies and tools I master to build amazing digital solutions
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Skills
          </button>
          {Object.keys(skillCategories).map((key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeCategory === key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {skillCategories[key].icon}
              {skillCategories[key].title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Skills Cards */}
        <div className="space-y-8">
          {getSkillsToShow().map(([category, data], cardIdx) => (
            <div
              key={category}
              className="relative group"
              onMouseEnter={() => setHoveredCard(cardIdx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div 
                className="relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
                style={{
                  transform: hoveredCard === cardIdx ? 'translateY(-4px)' : 'translateY(0)',
                }}
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 bg-gradient-to-r ${data.color} rounded-xl text-white shadow-md`}>
                    {data.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{data.title}</h3>
                  <div className="flex-1 h-px bg-gray-200"></div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {data.skills.map((skill, idx) => {
                    const currentIndex = skillIndexCounter++;
                    const isAnimated = animated[currentIndex];
                    
                    return (
                      <div key={idx} className="group/skill">
                        <div className="relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300">
                          <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center gap-2">
                              <div className="text-blue-600">
                                {skill.icon}
                              </div>
                              <div>
                                <span className="text-gray-800 font-medium text-sm">{skill.name}</span>
                                <p className="text-xs text-gray-500">{skill.description}</p>
                              </div>
                            </div>
                            <span className="text-sm font-semibold text-blue-600">
                              {isAnimated ? skill.level : 0}%
                            </span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`absolute inset-y-0 left-0 bg-gradient-to-r ${data.color} rounded-full transition-all duration-1000 ease-out`}
                              style={{ width: `${getProgressWidth(skill.level, currentIndex)}%` }}
                            ></div>
                          </div>
                          
                          {/* Level Badge */}
                          <div className="absolute -right-1 -top-1">
                            <div className={`px-2 py-0.5 text-xs rounded-full bg-gradient-to-r ${data.color} text-white shadow-sm`}>
                              {skill.level >= 85 ? 'Expert' : skill.level >= 75 ? 'Advanced' : 'Intermediate'}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-center text-lg font-semibold text-gray-800 mb-6 flex items-center justify-center gap-2">
            <Rocket size={20} className="text-blue-600" />
            Also experienced with
            <Award size={20} className="text-blue-600" />
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Problem Solving", "Clean Code", "Agile Methodology", 
              "Code Review", "Testing/Debugging", "Performance Optimization",
              "Team Collaboration", "Technical Documentation", "UI/UX Principles",
              "System Design", "Code Refactoring", "Security Best Practices"
            ].map((tag, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Projects Completed", value: "20+", icon: <Code2 size={24} />, color: "bg-blue-500" },
            { label: "Years Experience", value: "3+", icon: <Zap size={24} />, color: "bg-blue-600" },
            { label: "Happy Clients", value: "15+", icon: <Sparkles size={24} />, color: "bg-blue-500" },
            { label: "Tech Stacks", value: "10+", icon: <Layers size={24} />, color: "bg-blue-600" }
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className={`inline-flex p-2 ${stat.color} rounded-xl mb-3 text-white`}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;