import React, { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
        {/* Card Header with Icon */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
          <div className="text-5xl mb-2">{project.icon}</div>
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          {project.live && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white text-xs font-medium">Live</span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6">
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Features */}
          {project.features && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.features.slice(0, 3).map((feature, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {/* GitHub Button - Opens YOUR GitHub profile */}
            <a
              href="https://github.com/uzairnaveed04"
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center px-4 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <span>🐙</span> GitHub Profile
            </a>
            
            {/* Project Demo Button - Shows project images */}
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 text-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <span>🚀</span> Project Demo
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Project Demo - Shows project-specific images */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex justify-between items-center">
              <h3 className="text-white font-bold text-xl">{project.title} - Demo</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-white hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center text-xl"
              >
                ✕
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6">
              {/* Project Info */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-800 mb-2">📖 About this project:</h4>
                <p className="text-gray-600">{project.description}</p>
              </div>

              {/* Tech Stack in Modal */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-800 mb-2">⚙️ Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features in Modal */}
              {project.features && (
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-800 mb-2">✨ Key Features:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                        <span className="text-green-500">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Project Images - Project specific */}
              {project.demoImages && project.demoImages.length > 0 ? (
                <div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">📸 Screenshots:</h4>
                  <div className="space-y-4">
                    {project.demoImages.map((img, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-2">
                        <img 
                          src={img} 
                          alt={`${project.title} - Screenshot ${idx + 1}`}
                          className="w-full rounded-lg shadow-md hover:shadow-xl transition-shadow"
                        />
                        {project.demoCaptions && project.demoCaptions[idx] && (
                          <p className="text-center text-gray-600 text-sm mt-2 italic">
                            {project.demoCaptions[idx]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                  <div className="text-6xl mb-4">🎯</div>
                  <p className="text-gray-600 font-medium">Demo screenshots coming soon!</p>
                  <p className="text-gray-400 text-sm mt-2">This project is actively being documented</p>
                </div>
              )}
              
              {/* Project Links */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex gap-3">
                <a
                  href="https://github.com/uzairnaveed04"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 transition-colors"
                >
                  <span>🐙</span> View GitHub Profile
                </a>
                {project.live && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">
                    <span>✅</span> Live Project
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;