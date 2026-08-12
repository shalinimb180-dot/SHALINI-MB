const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/shalinimb', emoji: '🔗' },
  { label: 'GitHub', href: 'https://github.com/shalinimb-180dot', emoji: '💻' },
  { label: 'Email', href: 'mailto:shalinimb68@gmail.com', emoji: '✉️' }
];

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-24">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-white/5 px-4 py-2 text-sm text-aqua shadow-glow backdrop-blur-xl">
            AI/ML Engineer + Data Science Enthusiast
          </div>
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.34em] text-aqua/80">Hi, I'm</p>
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Shalini MB</h1>
              <p className="text-2xl font-semibold text-slate-100">AI/ML Engineer | Data Science Enthusiast | Full-Stack Developer</p>
            </div>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I am a final-year Computer Science and Data Science student with hands-on experience in AI, machine learning, computer vision, and full-stack development. I build data-driven systems and intelligent applications that solve real-world problems while delivering polished user experiences.
            </p>
            <p className="text-lg font-medium text-aqua">“Engineering Intelligence. Building the Future.”</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-electric to-violet px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:scale-[1.02]"
            >
              Explore My Work
            </a>
            {/* Download Resume removed */}
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:border-aqua hover:text-aqua"
              >
                <span>{link.emoji}</span>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-slate-900/60 p-6 shadow-soft backdrop-blur-xl">
          <div className="absolute inset-0 rounded-[32px] border border-white/5" />
          <div className="relative rounded-[28px] bg-[#07101e] p-6">
            <div className="mb-6 flex flex-col items-center gap-5 rounded-3xl bg-[#081428] p-7 text-center text-slate-300 sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-electric to-violet p-1 shadow-glow">
                  <img
                    src="/profile.jpeg"
                    alt="Shalini MB"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Professional identity</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Shalini MB</h3>
                  <p className="mt-1 text-sm text-slate-400">AI/ML Engineer • Data Science • Full-Stack</p>
                </div>
              </div>
              <span className="rounded-full bg-white/5 px-4 py-2 text-xs text-aqua">Engineering Intelligence</span>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-[#081728]/80 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Model</p>
                <h3 className="mt-3 text-xl font-semibold text-white">EVT-CLIP++</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">Industrial anomaly detection using vision-language analysis and computer vision.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#081728]/80 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Tech stack</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-300">
                  <span className="rounded-full bg-white/5 px-3 py-1">Python</span>
                  <span className="rounded-full bg-white/5 px-3 py-1">PyTorch</span>
                  <span className="rounded-full bg-white/5 px-3 py-1">Django</span>
                </div>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-[24px] border border-white/10 bg-[#06121f]/90 p-4">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-400">
                <span>Abstract inference graph</span>
                <span>98% uptime</span>
              </div>
              <div className="h-72 rounded-3xl bg-[radial-gradient(circle_at_top_left,_rgba(107,109,255,0.12),transparent_32%),linear-gradient(90deg,rgba(99,102,241,0.12),transparent_55%)] p-4">
                <div className="relative h-full rounded-[24px] border border-white/10 bg-black/20 p-4">
                  <div className="absolute left-6 top-10 h-12 w-12 rounded-full bg-aqua/30 blur-2xl" />
                  <div className="absolute right-8 top-16 h-8 w-8 rounded-full bg-violet/30 blur-2xl" />
                  <div className="relative h-full">
                    <div className="absolute left-8 top-14 h-12 w-12 rounded-full border border-white/15 bg-white/5" />
                    <div className="absolute left-24 top-28 h-24 w-1 rounded-full bg-aqua/50" />
                    <div className="absolute left-28 top-18 h-1 w-20 rounded-full bg-violet/70" />
                    <div className="absolute right-12 top-32 h-28 w-1 rounded-full bg-violet/40" />
                    <div className="absolute right-24 bottom-20 h-1 w-14 rounded-full bg-aqua/60" />
                    <div className="absolute inset-x-10 bottom-12 h-16 rounded-3xl border border-white/10 bg-slate-900/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
