export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          About Me
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Get to know more about my journey and expertise
        </p>
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-secondary/10 to-accent/10 rounded-full blur-3xl"></div>
          
          <div className="relative space-y-6 text-lg text-gray-700 leading-relaxed">
            <p className="text-xl font-semibold text-gray-900 flex items-center gap-3">
              <span className="text-3xl">👨‍💻</span>
              Full Stack Developer passionate about building innovative web solutions that solve real-world problems.
            </p>
            <p>
              I specialize in creating <span className="font-semibold text-primary">scalable, high-performance applications</span> using modern technologies like Next.js, Node.js, and PostgreSQL. 
              With expertise in both frontend and backend development, I bring ideas to life through clean, maintainable code.
            </p>
            <p>
              My approach combines <span className="font-semibold text-secondary">technical excellence</span> with user-centric design, ensuring that every application I build is not only 
              functional but also delivers an exceptional user experience. I'm constantly learning and adapting to new technologies 
              to stay at the forefront of web development.
            </p>
            
            <div className="pt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <span className="text-2xl">🎯</span>
                <span className="text-sm font-medium text-gray-800">Problem Solver</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl border border-secondary/20">
                <span className="text-2xl">🤝</span>
                <span className="text-sm font-medium text-gray-800">Team Player</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl border border-accent/20">
                <span className="text-2xl">⚡</span>
                <span className="text-sm font-medium text-gray-800">Fast Learner</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
