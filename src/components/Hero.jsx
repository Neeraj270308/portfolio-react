function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 lg:px-20 pt-20"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <p className="text-emerald-400 font-mono mb-4">
            Hello Guys, I'm
          </p>

          <h1 className="text-6xl lg:text-8xl font-black leading-none">
            NEERAJ
          </h1>

          <h2 className="text-4xl lg:text-5xl text-zinc-400 mt-3">
            Frontend Engineer
          </h2>

          <p className="mt-8 text-zinc-400 max-w-xl text-lg leading-relaxed">
            Passionate React Developer focused on building
            modern, responsive and high-performance web
            applications using React, Tailwind CSS, Java
            and Data Structures & Algorithms.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="
                px-8
                py-3
                bg-emerald-500
                text-black
                font-semibold
                rounded-xl
                hover:bg-emerald-400
                transition
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
                px-8
                py-3
                border
                border-zinc-700
                rounded-xl
                hover:border-emerald-500
                transition
              "
            >
              Contact Me
            </a>
          </div>

          {/* Tech Stack */}
          <div className="mt-10 flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm">
              React
            </span>

            <span className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm">
              Tailwind CSS
            </span>

            <span className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm">
              Java
            </span>

            <span className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm">
              DSA
            </span>
          </div>
        </div>

        {/* Right Side - Profile Card */}
        <div className="flex justify-center lg:justify-end">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 shadow-2xl">

            {/* Window Buttons */}
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            {/* Profile Image */}
            <img
              src="/images/profile.jpg"
              alt="Neeraj"
              className="
                w-72
                h-72
                md:w-96
                md:h-96
                object-cover
                rounded-2xl
              "
            />

            {/* Info */}
            <div className="mt-5 text-center">
              <h3 className="text-2xl font-bold">
                Neeraj Kollepara
              </h3>

              <p className="text-zinc-400 mt-1">
                React Developer
              </p>

              <div className="mt-4 flex justify-center gap-2">
                <span className="px-3 py-1 text-xs bg-emerald-500/10 text-emerald-400 rounded-full">
                  Available
                </span>

                <span className="px-3 py-1 text-xs bg-zinc-800 rounded-full">
                  Open to Work
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;