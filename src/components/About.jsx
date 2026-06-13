import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-8 sm:p-12 backdrop-blur-sm">
        <div className="flex items-center space-x-3 mb-6">
          <svg className="w-7 h-7 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">About Me</h2>
        </div>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
          I am a dedicated software developer and computer science student with a strong passion for building structured, lag-free digital experiences. Whether implementing foundational algorithms in object-oriented environments or mapping out full-stack applications, I lean toward clean code paradigms and professional design aesthetics.
        </p>
      </div>
    </section>
  );
};

export default About;