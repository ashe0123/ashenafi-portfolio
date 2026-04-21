const skillCategories = [
  {
    title: "Frontend Development",
    icon: "🎨",
    skills: ["Next.js", "HTML5", "Tailwind CSS", "JavaScript", "TypeScript", "Responsive Design"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: ["Node.js", "PostgreSQL", "RESTful APIs", "Express.js", "Database Design"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Tools & Technologies",
    icon: "🛠️",
    skills: ["Git", "VS Code", "GitHub", "Vercel", "npm/yarn", "Postman"],
    color: "from-purple-500 to-pink-500",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Technical Skills
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Technologies and tools I work with
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group bg-white p-8 rounded-3xl border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`text-5xl p-4 rounded-2xl bg-gradient-to-br ${category.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skill}
                      className="flex items-center text-gray-700 text-lg group-hover:translate-x-2 transition-transform duration-300"
                      style={{ transitionDelay: `${skillIndex * 50}ms` }}
                    >
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3 group-hover:w-3 group-hover:h-3 transition-all`}></span>
                      <span className="group-hover:text-gray-900 group-hover:font-medium transition-all">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Core Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "Full Stack Development", icon: "💻" },
              { name: "RESTful API Design", icon: "🔌" },
              { name: "Database Management", icon: "🗄️" },
              { name: "Version Control", icon: "📦" },
              { name: "Agile Methodology", icon: "🔄" },
              { name: "Problem Solving", icon: "🧩" },
              { name: "Code Review", icon: "👀" },
              { name: "Performance Optimization", icon: "⚡" },
            ].map((competency) => (
              <span
                key={competency.name}
                className="group px-6 py-3 bg-white border-2 border-gray-100 hover:border-primary/30 text-gray-800 rounded-2xl text-sm font-medium hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">{competency.icon}</span>
                {competency.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
