const educationItems = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Adichunchanagiri Institute of Technology',
    dates: '2023 – 2027',
    location: 'Chikkamagaluru'
  },
  {
    degree: 'PUC (PCMB)',
    institution: 'St. Joseph’s Girls PU Convent',
    dates: '2021 – 2023',
    location: 'Chikkamagaluru',
    result: '90%'
  }
];

function EducationSection() {
  return (
    <section id="education" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Education</p>
        <h2 className="text-3xl font-semibold text-white">Academic Timeline</h2>
      </div>
      <div className="space-y-8">
        {educationItems.map((item) => (
          <div key={item.degree} className="card-float flex flex-col gap-4 rounded-[32px] border border-white/10 bg-[#07101e]/80 p-7 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.dates}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.degree}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.institution}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-right">
              <p className="text-sm text-slate-500">Location</p>
              <p className="mt-2 text-lg font-semibold text-white">{item.location}</p>
              {item.result ? <p className="mt-2 text-sm text-slate-300">{item.result}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
