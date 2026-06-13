import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="py-28 px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="font-mono text-emerald-400 mb-2">
            ~/contact
          </p>

          <h2 className="text-5xl font-black">
            Let's Connect
          </h2>

          <p className="text-zinc-400 mt-4 max-w-2xl">
            Looking for a frontend developer, collaborator,
            or just want to discuss a project?
            Feel free to reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">

            <div className="bg-zinc-800 px-4 py-3 flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            <div className="p-6 font-mono text-sm">

              <p className="text-emerald-400">
                neeraj@portfolio
              </p>

              <p className="mt-2">
            
              </p>

              <p className="text-zinc-400 mt-4">
                Frontend Developer
              </p>

              <p className="text-zinc-400">
                React Enthusiast
              </p>

              <p className="text-zinc-400">
                Java Programmer
              </p>

              <p className="mt-6 text-emerald-400">
                Contact--info
              </p>

              <p className="mt-3 text-zinc-300">
                📧 k.n.neeraj2703@gmail.com
              </p>

              <p className="text-zinc-300">
                📍 Telangana, India
              </p>

              <p className="text-zinc-300">
                💼 Open To Opportunities
              </p>

            </div>
          </div>

          {/* Right Side */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

            <h3 className="text-2xl font-bold mb-8">
              Send Message
            </h3>

            {success && (
              <div className="mb-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-lg">
                Message sent successfully.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>
                <label className="block mb-2 text-zinc-400">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    bg-black
                    border
                    border-zinc-800
                    rounded-xl
                    px-4
                    py-3
                    text-white
                    focus:outline-none
                    focus:border-emerald-500
                  "
                />
              </div>

              <div>
                <label className="block mb-2 text-zinc-400">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    bg-black
                    border
                    border-zinc-800
                    rounded-xl
                    px-4
                    py-3
                    text-white
                    focus:outline-none
                    focus:border-emerald-500
                  "
                />
              </div>

              <div>
                <label className="block mb-2 text-zinc-400">
                  Message
                </label>

                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    bg-black
                    border
                    border-zinc-800
                    rounded-xl
                    px-4
                    py-3
                    text-white
                    resize-none
                    focus:outline-none
                    focus:border-emerald-500
                  "
                />
              </div>

              <button
                type="submit"
                className="
                  w-full
                  py-3
                  bg-emerald-500
                  text-black
                  font-bold
                  rounded-xl
                  hover:bg-emerald-400
                  transition
                "
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-zinc-800 pt-8 text-center text-zinc-500">
          © {new Date().getFullYear()} Neeraj Kollepara.
          Built with React & Tailwind CSS.
        </div>

      </div>
    </section>
  );
}

export default Contact;