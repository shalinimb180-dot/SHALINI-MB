const certifications = [
  { title: 'Artificial Intelligence', issuer: 'Unlox and Trivion Technology', year: '2024' },
  { title: 'Programming with Python', issuer: 'Simplilearn', year: '2024' },
  { title: 'Full Stack Development using Django Framework', issuer: 'e-Swara TECHNOLOGIES', year: '2024' },
  { title: 'Machine Learning A-Z: AI, Python & R', issuer: 'SuperDataScience (Udemy)', year: '2024' },
  { title: 'Azure Fundamentals', issuer: 'Simplilearn', year: '2024' },
  { title: 'OOPS in Java', issuer: 'Simplilearn', year: '2024' }
];

function CertificationSection() {
  return (
    <section id="certifications" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Certifications</p>
        <h2 className="text-3xl font-semibold text-white">Professional Certifications</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {certifications.map((cert) => (
          <div key={cert.title} className="card-float rounded-[32px] border border-white/10 bg-[#07101e]/80 p-6 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-aqua/30">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{cert.issuer}</p>
            <h3 className="mt-4 text-xl font-semibold text-white">{cert.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CertificationSection;
