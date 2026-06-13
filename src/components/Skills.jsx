import React from "react";

const skills = [
  { name: "React.js", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Java", level: 88 },
  { name: "DSA", level: 85 },
  { name: "Git & GitHub", level: 90 },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-16">
          <p className="font-mono text-emerald-400 mb-2">
            ~/skills
          </p>

          <h2 className="text-5xl font-black">
            Skill Matrix
          </h2>

          <p className="text-zinc-400 mt-4 max-w-2xl">
            Technologies and tools I use to build modern,
            scalable and high-performance applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left Side */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>

            <h3 className="text-xl font-bold mb-8">
              Development Stack
            </h3>

            {skills.map((skill, index) => (
              <div key={index} className="mb-6">

                <div className="flex justify-between mb-2">
                  <span>{skill.name}</span>
                  <span className="text-emerald-400">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

            <h3 className="text-xl font-bold mb-8">
              Tech Overview
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-black rounded-xl p-5 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Frontend
                </p>
                <h4 className="text-3xl font-bold text-emerald-400 mt-2">
                  3+
                </h4>
                <p className="text-sm text-zinc-500 mt-2">
                  Technologies
                </p>
              </div>

              <div className="bg-black rounded-xl p-5 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Projects
                </p>
                <h4 className="text-3xl font-bold text-emerald-400 mt-2">
                  15+
                </h4>
                <p className="text-sm text-zinc-500 mt-2">
                  Completed
                </p>
              </div>

              <div className="bg-black rounded-xl p-5 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  DSA Problems
                </p>
                <h4 className="text-3xl font-bold text-emerald-400 mt-2">
                  300+
                </h4>
                <p className="text-sm text-zinc-500 mt-2">
                  Solved
                </p>
              </div>

              <div className="bg-black rounded-xl p-5 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Experience
                </p>
                <h4 className="text-3xl font-bold text-emerald-400 mt-2">
                  2+
                </h4>
                <p className="text-sm text-zinc-500 mt-2">
                  Years Learning
                </p>
              </div>

            </div>

            <div className="mt-8 p-5 bg-black rounded-xl border border-zinc-800 font-mono text-sm">
              <p className="text-emerald-400">
                STATUS: AVAILABLE_FOR_WORK
              </p>

              <p className="text-zinc-400 mt-3">
                Focused on React.js, Java and scalable
                frontend architecture.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;