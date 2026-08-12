const skills = [
  {
    title: 'Programming',
    items: ['Python', 'Java', 'C++', 'HTML', 'CSS']
  },
  {
    title: 'AI / Machine Learning',
    items: ['Scikit-learn', 'TensorFlow', 'Keras', 'NumPy', 'Pandas']
  },
  {
    title: 'Data Science',
    items: ['Data Visualization', 'Pandas', 'NumPy', 'Matplotlib', 'OpenCV']
  },
  {
    title: 'Web Development',
    items: ['Django', 'MERN stack', 'Flask']
  },
  {
    title: 'Databases',
    items: ['SQL', 'MongoDB']
  },
  {
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Vercel', 'Azure']
  }
];

function SkillsSection() {
  return (
    <section id="skills" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Skills</p>
        <h2 className="text-3xl font-semibold text-white">Technical Skills</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill) => (
          <div key={skill.title} className="card-float rounded-[32px] border border-white/10 bg-[#07101e]/80 p-6 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-aqua/30">
            <h3 className="mb-4 text-xl font-semibold text-white">{skill.title}</h3>
            <div className="grid gap-3">
              {skill.items.map((item) => (
                <span key={item} className="inline-flex rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
