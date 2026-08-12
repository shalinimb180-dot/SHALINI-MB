function AboutSection() {
  return (
    <section id="about" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">About</p>
        <h2 className="text-3xl font-semibold text-white">About Me</h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-[#07101e]/80 p-8 shadow-soft backdrop-blur-xl">
          <p className="text-base leading-8 text-slate-300">
            I am a final-year Bachelor of Engineering student in Computer Science with a strong focus on Data Science, AI, and full-stack software development. My experience spans building intelligent systems, developing data-driven applications, and deploying interactive web solutions. I enjoy solving complex problems with machine learning models and delivering polished products that combine data science and engineering best practices.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Education</p>
              <p className="mt-3 text-lg font-semibold text-white">B.E. Computer Science</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Domain</p>
              <p className="mt-3 text-lg font-semibold text-white">AI, ML, Data Science</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Tools</p>
              <p className="mt-3 text-lg font-semibold text-white">Python, Django, TensorFlow, SQL</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Interests</p>
              <p className="mt-3 text-lg font-semibold text-white">Machine Learning, Computer Vision</p>
            </div>
          </div>
        </div>
        <div className="rounded-[32px] border border-white/10 bg-[#081523]/80 p-8 shadow-soft backdrop-blur-xl">
          <div className="mb-6 text-slate-300">
            <p className="text-sm uppercase tracking-[0.24em] text-aqua/90">Academic focus</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Technical growth through practical work.</h3>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Academic result</p>
              <p className="mt-2 text-lg font-semibold text-white">PUC (PCMB) - 90%</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Certifications</p>
              <p className="mt-2 text-lg font-semibold text-white">AI, Azure, Python, Java</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Project focus</p>
              <p className="mt-2 text-lg font-semibold text-white">AI-driven products and research tools</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
