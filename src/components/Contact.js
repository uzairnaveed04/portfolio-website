// Contact.jsx - Working Email Integration
import React, { useState } from 'react';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);

  const contactInfo = [
    { icon: "📧", label: "Email", value: "uzairnaveed005@gmail.com", link: "mailto:uzairnaveed005@gmail.com", gradient: "from-red-500 to-orange-500" },
    { icon: "🐙", label: "GitHub", value: "github.com/uzairnaveed04", link: "https://github.com/uzairnaveed04", gradient: "from-gray-600 to-gray-800" },
    { icon: "🔗", label: "LinkedIn", value: "linkedin.com/in/uzair-naveed", link: "https://www.linkedin.com/in/uzair-naveed-7ba289353", gradient: "from-blue-500 to-blue-700" },
    { icon: "📱", label: "WhatsApp", value: "+92 340 5347919", link: "https://wa.me/923405347919", gradient: "from-green-500 to-green-600" },
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Using EmailJS or FormSubmit (Free)
      // Option 1: Using FormSubmit.co (Completely Free, No Signup)
      const response = await fetch('https://formsubmit.co/ajax/uzairnaveed005@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (response.ok) {
        setShowSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setShowSuccess(false), 4000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (err) {
      setError('Something went wrong. Please try again or email me directly.');
      setTimeout(() => setError(''), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section 
      id="contact" 
      className="relative py-28 px-4 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 30%, #0a0a2a 0%, #050510 100%)',
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse delay-2000"></div>
        
        {/* Floating Particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: `rgba(255,255,255,${Math.random() * 0.5})`,
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 5}s ease-in-out infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}

        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-70"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 rounded-full px-6 py-2">
                <span className="text-white font-bold text-sm tracking-wider flex items-center gap-2">
                  <span>⚡</span>
                  LET'S CONNECT
                  <span>⚡</span>
                </span>
              </div>
            </div>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In
            </span>
            <span className="text-white"> Touch</span>
          </h2>
          
          <div className="flex justify-center gap-2 mb-5">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-amber-500 rounded-full"></div>
            <div className="w-8 h-1 bg-amber-500 rounded-full"></div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-amber-500 rounded-full"></div>
          </div>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's create something extraordinary together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* LEFT COLUMN - Contact Cards */}
          <div className="space-y-5">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  animation: `slideInLeft 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${item.gradient} rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden">
                  <div className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`text-3xl group-hover:scale-110 transition-all duration-300 group-hover:rotate-6`}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{item.label}</p>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-gray-200 font-medium hover:text-white transition-colors text-sm"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(item.link.replace('mailto:', '').replace('https://', '').replace('wa.me/', ''))}
                      className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700 transition-all duration-300 group/btn"
                      title="Copy to clipboard"
                    >
                      <span className="text-gray-400 group-hover/btn:text-white transition-colors">📋</span>
                    </button>
                  </div>
                  
                  <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${item.gradient} transition-all duration-500 ${hoveredCard === index ? 'w-full' : 'w-0'}`}></div>
                </div>
              </div>
            ))}

            {/* Availability Status */}
            <div className="relative group mt-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-emerald-500/10 to-green-500/10 backdrop-blur-sm rounded-2xl p-4 border border-emerald-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                    </div>
                    <span className="text-emerald-400 font-semibold">Available for immediate work</span>
                  </div>
                  <span className="text-emerald-400 text-2xl">✨</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Working Contact Form */}
          <div
            className="relative group"
            style={{
              animation: 'slideInRight 0.5s ease-out 0.2s both'
            }}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            
            <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-900/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-800">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">✉️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                  <p className="text-gray-400 text-sm">I'll get back to you within 24h</p>
                </div>
              </div>
              
              {/* IMPORTANT: This form will send emails directly to uzairnaveed005@gmail.com */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="relative group/input">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="w-full px-4 pt-6 pb-2 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all peer"
                  />
                  <label className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-400 peer-focus:-translate-y-0">
                    Your Name
                  </label>
                </div>
                
                <div className="relative group/input">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="w-full px-4 pt-6 pb-2 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all peer"
                  />
                  <label className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-400 peer-focus:-translate-y-0">
                    Your Email
                  </label>
                </div>
                
                <div className="relative group/input">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder=" "
                    className="w-full px-4 pt-6 pb-2 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all peer resize-none"
                  ></textarea>
                  <label className="absolute left-4 top-4 text-gray-400 transition-all duration-300 peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-400">
                    Your Message
                  </label>
                </div>
                
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group/btn relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl py-3.5 font-bold text-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <span>🚀</span>
                        Send Message
                        <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 transform translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                </button>
              </form>

              {/* Success Message */}
              {showSuccess && (
                <div className="mt-4 p-4 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-500/50 rounded-xl animate-slideDown">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <p className="text-emerald-400 font-semibold">Message Sent Successfully!</p>
                      <p className="text-gray-400 text-sm">I'll get back to you soon.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-4 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/50 rounded-xl animate-slideDown">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      <span className="text-2xl">⚠️</span>
                    </div>
                    <div>
                      <p className="text-red-400 font-semibold">Error!</p>
                      <p className="text-gray-400 text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-800">
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3 text-sm text-gray-400 group/info">
                    <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover/info:bg-blue-500/20 transition-colors">
                      <span>📍</span>
                    </div>
                    <span>Available for remote work worldwide</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400 group/info">
                    <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover/info:bg-blue-500/20 transition-colors">
                      <span>⏱️</span>
                    </div>
                    <span>Response time: Within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400 group/info">
                    <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center group-hover/info:bg-blue-500/20 transition-colors">
                      <span>🌍</span>
                    </div>
                    <span>Open to international collaborations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
            <span>⚡</span>
            Let's build something amazing together
            <span>⚡</span>
          </p>
        </div>
      </div>

      {/* Copy Notification */}
      {copied && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
            <span className="text-xl">✓</span>
            <span className="font-semibold">Copied to clipboard!</span>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            25% { transform: translateY(-10px) translateX(5px); }
            75% { transform: translateY(10px) translateX(-5px); }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-slideDown {
            animation: slideDown 0.3s ease-out;
          }
          
          .animate-slideUp {
            animation: slideUp 0.3s ease-out;
          }
        `}
      </style>
    </section>
  );
};

export default Contact;