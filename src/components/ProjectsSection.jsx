const projects = [
  {
    title: 'Vision Text Anomaly Detection',
    subtitle: 'EVT-CLIP++ Industrial Anomaly Detection',
    description: 'Developed a zero-shot industrial anomaly segmentation framework using PyTorch and CLIP to detect and localize defects without labeled anomalous training data.',
    highlights: ['Vision-language model integration', 'Pixel-level anomaly localization', 'Dynamic prompt generation', 'Streamlit-based inspection interface'],
    technologies: ['PyTorch', 'CLIP', 'Streamlit', 'Computer Vision'],
    link: '#'
  },
  {
    title: 'Bibliotrack-AI',
    subtitle: 'AI-powered E-Commerce Bookstore',
    description: 'Developed an AI-driven bookstore platform with personalized recommendations, chatbot assistance, and a book club community for data-driven user engagement.',
    highlights: ['AI recommendation engine', 'Customer support chatbot', 'Personalized book discovery', 'Community-focused design'],
    technologies: ['Django', 'Machine Learning', 'Python', 'NLP'],
    link: '#'
  },
  {
    title: 'Domain-Specific RAG Chatbot',
    subtitle: 'AI-Powered Research Assistant',
    description: 'Built a PDF document question-answering system using LangChain, FAISS, Google Gemini, and Streamlit for retrieval-augmented generation and semantic search.',
    highlights: ['PDF knowledge extraction', 'Semantic search with embeddings', 'Source-backed responses', 'Conversational AI interface'],
    technologies: ['Python', 'LangChain', 'FAISS', 'Streamlit'],
    link: '#'
  }
];

function ProjectsSection() {
  return (
    <section id="projects" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Projects</p>
        <h2 className="text-3xl font-semibold text-white">Featured Projects</h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.title} className={`card-float group relative overflow-hidden rounded-[32px] border border-white/10 bg-[#081424]/80 p-8 shadow-soft transition hover:-translate-y-1 hover:border-aqua/30 ${index === 0 ? 'lg:col-span-2' : ''}`}>
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-electric via-violet to-aqua opacity-40" />
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.28em] text-aqua/80">{project.subtitle}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 text-slate-300">{project.description}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Problem Solved</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-aqua" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Technologies</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Removed 'View Details' button per request */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
