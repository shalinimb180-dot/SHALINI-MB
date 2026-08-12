function ContactSection() {
  return (
    <section id="contact" className="mt-24 scroll-mt-24">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.32em] text-aqua/80">Contact</p>
        <h2 className="text-3xl font-semibold text-white">Let's Build Something Intelligent Together.</h2>
      </div>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#07101e]/80 p-8 shadow-soft backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">Reach out</p>
          <div className="mt-7 space-y-5 text-slate-300">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Email</p>
              <p className="mt-2 text-base text-white">shalinimb68@gmail.com</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">LinkedIn</p>
              <a href="https://linkedin.com/in/shalinimb" className="mt-2 block text-base text-aqua transition hover:text-white">linkedin.com/in/shalinimb</a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">GitHub</p>
              <a href="https://github.com/shalinimb-180dot" className="mt-2 block text-base text-aqua transition hover:text-white">github.com/shalinimb-180dot</a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Location</p>
              <p className="mt-2 text-base text-white">Chikkamagaluru, India</p>
            </div>
          </div>
        </div>
        <form className="rounded-[32px] border border-white/10 bg-[#07101e]/80 p-8 shadow-soft backdrop-blur-xl">
          <div className="grid gap-6">
            <label className="space-y-2 text-slate-300">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Name</span>
              <input type="text" placeholder="Your name" className="w-full rounded-3xl border border-white/10 bg-[#0e172b]/90 px-4 py-3 text-white outline-none transition focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10" />
            </label>
            <label className="space-y-2 text-slate-300">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Email</span>
              <input type="email" placeholder="Your email" className="w-full rounded-3xl border border-white/10 bg-[#0e172b]/90 px-4 py-3 text-white outline-none transition focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10" />
            </label>
            <label className="space-y-2 text-slate-300">
              <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Message</span>
              <textarea rows="5" placeholder="Tell me about your project" className="w-full rounded-3xl border border-white/10 bg-[#0e172b]/90 px-4 py-3 text-white outline-none transition focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10" />
            </label>
            <button type="submit" className="inline-flex w-full justify-center rounded-full bg-gradient-to-r from-electric to-violet px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
