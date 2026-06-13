import React from "react";

const projects = [
  {
    title: "College Website",
    tech: "React • Tailwind • Responsive UI",
    description:
      "Modern college website with responsive design and interactive sections.",
    status: "LIVE",
    github: "https://collegewebsiteneeraj.netlify.app",
  },
  {
    title: "Personal Portfolio",
    tech: "React • Tailwind • Vite",
    description:
      "Professional developer portfolio showcasing skills and projects.",
    status: "LIVE",
    github: "https://portfolioneeraj2703.netlify.app",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="font-mono text-emerald-400 mb-2">
            ~/projects
          </p>

          <h2 className="text-5xl font-black">
            Featured Projects
          </h2>

          <p className="text-zinc-400 mt-4 max-w-2xl">
            Some of my recent work and web applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                overflow-hidden
                hover:border-emerald-500
                transition-all
                duration-300
              "
            >
              <div className="bg-zinc-800 px-4 py-3 flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              <div className="p-6">

                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">
                    {project.title}
                  </h3>

                  <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400">
                    {project.status}
                  </span>
                </div>

                <p className="text-zinc-400 text-sm mb-3">
                  {project.tech}
                </p>

                <p className="text-zinc-300 mb-6">
                  {project.description}
                </p>

                <div className="flex gap-3">

                  {/* View Code Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex-1
                      text-center
                      py-2
                      bg-emerald-500
                      text-black
                      font-semibold
                      rounded-xl
                      hover:bg-emerald-400
                      transition
                    "
                  >
                    Visit Project
                  </a>

                  {/* Arrow Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      px-4
                      py-2
                      border
                      border-zinc-700
                      rounded-xl
                      hover:border-emerald-500
                      flex
                      items-center
                      justify-center
                      transition
                    "
                  >
                    →
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;