const achievements = [
  {
    title: 'Academic Excellence',
    description: 'Achieved 90% in PUC (PCMB) with a strong foundation in science and mathematics.',
    badge: 'Top Academic Performance'
  }
];

function AchievementsSection() {
  return (
    <section id="achievements" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Achievements</p>
        <h2 className="text-3xl font-semibold text-white">Key Highlights</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {achievements.map((item) => (
          <div key={item.title} className="card-float rounded-[32px] border border-white/10 bg-[#07101e]/80 p-6 shadow-soft backdrop-blur-xl">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-electric to-violet text-2xl shadow-glow">
              🏆
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-4 text-slate-300">{item.description}</p>
            <p className="mt-6 inline-flex rounded-full bg-white/5 px-4 py-2 text-sm text-aqua">{item.badge}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AchievementsSection;
