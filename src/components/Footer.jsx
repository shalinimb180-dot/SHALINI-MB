function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060d1d] px-6 py-8 text-slate-400 sm:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Shalini MB</p>
          <p className="mt-2 text-sm text-slate-400">Engineering Intelligence. Building the Future.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-300">
          <a href="https://github.com/shalinimb-180dot" className="transition hover:text-white">GitHub</a>
          <a href="https://linkedin.com/in/shalinimb" className="transition hover:text-white">LinkedIn</a>
          <a href="mailto:shalinimb68@gmail.com" className="transition hover:text-white">Email</a>
        </div>
        <p className="text-sm text-slate-500">© 2026 Shalini MB. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
