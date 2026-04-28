const projects = [
  {
    id: 1,
    title: "WAZEMA Saving and Credit",
    description: "A full-featured microfinance management system for savings, loans, and member management. Built with modern technologies to streamline cooperative financial operations.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
    demoLink: "https://wazema-frontend.vercel.app/",
    demoText: "Open Platform →",
    githubFrontend: "https://github.com/ashe0123/wazema-frontend",
    githubBackend: "https://github.com/ashe0123/wazema-backend",
    featured: true,
    gradient: "from-blue-600 via-cyan-500 to-teal-500",
  },
  {
    id: 2,
    title: "Bamboo Paradise Hotel",
    description: "An elegant eco-luxury hotel website featuring stunning design, room showcases, guest reviews, and booking functionality. Built with modern web technologies for an immersive user experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
    demoLink: "https://bamboo-paradise-hotel.vercel.app/",
    demoText: "Visit Hotel →",
    githubFrontend: "https://github.com/ashe0123/Bamboo-Paradise-Frontend",
    githubBackend: "https://github.com/ashe0123/Bamboo-Paradise-Backend",
    featured: true,
    gradient: "from-green-600 via-emerald-500 to-teal-500",
  },
  {
    id: 3,
    title: "Coming Soon",
    description: "Another innovative project on the way. Check back soon!",
    technologies: ["React", "Node.js", "MongoDB"],
    demoLink: "#",
    demoText: "Coming Soon",
    githubFrontend: "#",
    featured: false,
    gradient: "from-purple-600 via-pink-500 to-red-500",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Showcasing my recent work and technical expertise
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border ${
                project.featured ? 'border-primary/30 ring-4 ring-primary/10' : 'border-gray-100'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-20 animate-pulse"></div>
                <div className="relative z-10 text-center">
                  {project.featured && (
                    <div className="mb-2">
                      <span className="px-4 py-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xs font-bold">
                        ⭐ FEATURED PROJECT
                      </span>
                    </div>
                  )}
                  <span className="text-white text-3xl font-bold drop-shadow-lg">
                    {project.featured ? '🚀' : '🔜'}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed min-h-[80px]">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 text-gray-700 rounded-full text-xs font-medium hover:border-primary/30 hover:shadow-md transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.demoLink !== "#" && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-4 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg hover:shadow-primary/40 transition-all text-sm font-semibold group-hover:scale-105"
                    >
                      {project.demoText}
                    </a>
                  )}
                  {project.githubFrontend !== "#" && (
                    <a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 hover:shadow-lg transition-all text-sm font-semibold"
                      title="Frontend Repository"
                    >
                      <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </a>
                  )}
                  {project.githubBackend && (
                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-gray-700 text-white rounded-xl hover:bg-gray-600 hover:shadow-lg transition-all text-sm font-semibold"
                      title="Backend Repository"
                    >
                      API
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
