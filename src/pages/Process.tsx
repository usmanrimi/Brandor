import { Link } from 'react-router-dom';

const Process = () => {
  return (
    <div className="bg-surface text-on-surface selection:bg-tertiary-container selection:text-on-tertiary-container font-body">
      {/* TopNavBar */}
      <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-[#173b61]">
            <img alt="Brandor Logo" className="w-auto h-12" src="/logo.png" />
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/work" className="text-slate-600 hover:text-[#173b61] transition-colors font-['Manrope'] tracking-tight">Work</Link>
            <Link to="/services" className="text-slate-600 hover:text-[#173b61] transition-colors font-['Manrope'] tracking-tight">Services</Link>
            <Link to="/process" className="text-[#173b61] border-b-2 border-[#FD8916] pb-1 font-['Manrope'] tracking-tight">Process</Link>
            <Link to="/contact" className="text-slate-600 hover:text-[#173b61] transition-colors font-['Manrope'] tracking-tight">Contact</Link>
            <Link to="/contact" className="ml-4 px-6 py-2 bg-primary-container text-on-primary rounded-xl font-bold hover:opacity-80 transition-all duration-300">Let's Talk</Link>
          </div>
          <div className="md:hidden">
            <span className="material-symbols-outlined text-[#173b61] text-3xl">menu</span>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[716px] flex items-center px-8 overflow-hidden bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase rounded-full bg-secondary-container text-on-secondary-container">Our Approach</span>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-tight mb-8 font-headline">
                The art of <br/>capturing <span className="text-[#FD8916]">impact</span>.
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-xl font-body">
                At Brandor, we believe that every event and every brand has a story worth telling. We don't just record events—we meticulously document activities to showcase true impact to stakeholders and partners.
              </p>
            </div>
            <div className="relative hidden md:block">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-2">
                <img className="w-full h-full object-cover" alt="Modern minimalist design studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrSDVONb1ir-ijbyE5QKeoeGKiJbxtWuXdzOdthLQhj5cIvwqpL1R5KJykMLEB5qq7320t7dc8gZtbseNoqYGFZnK0It7OP53H52RftBH9u5t5Y9yUG8FDq8e6qsA7vPxv3FCO4a-OAV3ZTJLz6gzqr2_S4tYJPqiT2G5_NxmsQn3xPC2AcRsd2vtRkDauqH2K2DCWzp0nNSeJFRWzhwZQ0o1JHEZHvV79vAG20UFgSr8w7trOMsc0hDqmUky0NICZfceo9BFitQ" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-surface-container-high rounded-full blur-3xl opacity-60 mix-blend-multiply -z-10"></div>
            </div>
          </div>
        </section>

        {/* Process Journey (The Main Story) */}
        <section className="py-32 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col space-y-48">
              {/* Phase 01: Understand */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="sticky top-32">
                    <span className="text-8xl font-black text-primary/10 select-none">01</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-container mt-[-2rem] mb-6 tracking-tight font-headline">Understanding the Program</h2>
                    <p className="text-lg text-slate-700 leading-relaxed mb-8 font-body">
                      We study the objectives and goals of the event or organization. By immersing ourselves in your mission, we align our media production and branding strategy directly with what you want to achieve.
                    </p>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-4 text-secondary">
                        <span className="material-symbols-outlined text-lg bg-surface-container-highest p-2 rounded-lg">search</span>
                        <span className="font-bold text-sm">Deep Stakeholder Alignment</span>
                      </li>
                      <li className="flex items-center gap-4 text-secondary">
                        <span className="material-symbols-outlined text-lg bg-surface-container-highest p-2 rounded-lg">analytics</span>
                        <span className="font-bold text-sm">Objective Evaluation</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                    <img className="w-full h-full object-cover" alt="Collaborative meeting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_vAPBhu2X0RgKZ-pGCnxsQyXpxfLvcwo39z30D6yb5F0pWBmUCw-0KqzZzCCnt0A0REHSLlPa00ooXpCkp-A_ThJHjG4kuPRwaJLQ50BWZ70eQXgYjhfPvudZt-QNIrcHftEYU3zVcJOVEPSx7fnjwtJ4MSea3zsFI8g6nn6jlfom9UEatriZhl_VGP1YADo-j2n3s_32e-kT1jpcjfNrC3iPOJ3kVnZiDsfVfVntWadVaddBzujG0VcE6_eszC1YxDMTwEHnQA" />
                  </div>
                </div>
              </div>

              {/* Phase 02: Strategic Documentation */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                    <img className="w-full h-full object-cover" alt="Designer drawing diagrams" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ52n7VpC3G_V_i5K__cZ9C92B4N38Z578a_Z7YhUeSWe2n8H0c5A12z4K595n1pBvS5dE-U_4F6rRmV5XoFm-D9H3TqVp1A" />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="sticky top-32">
                    <span className="text-8xl font-black text-primary/10 select-none">02</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-container mt-[-2rem] mb-6 tracking-tight font-headline">Strategic Documentation</h2>
                    <p className="text-lg text-slate-700 leading-relaxed mb-8 font-body">
                      We capture important moments, speakers, and participant engagement. Through professional photography, full event video recording, and behind-the-scenes action footage.
                    </p>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-4 text-secondary">
                        <span className="material-symbols-outlined text-lg bg-surface-container-highest p-2 rounded-lg">camera</span>
                        <span className="font-bold text-sm">Professional Photography & Video</span>
                      </li>
                      <li className="flex items-center gap-4 text-secondary">
                        <span className="material-symbols-outlined text-lg bg-surface-container-highest p-2 rounded-lg">mic</span>
                        <span className="font-bold text-sm">Speaker & Participant Interviews</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Phase 03: Creative Storytelling */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="sticky top-32">
                    <span className="text-8xl font-black text-primary/10 select-none">03</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-container mt-[-2rem] mb-6 tracking-tight font-headline">Creative Storytelling</h2>
                    <p className="text-lg text-slate-700 leading-relaxed mb-8 font-body">
                      We transform footage and images into meaningful visual narratives. Whether it's an NGO documenting community outreach or a corporate training highlighted reel, we ensure your true impact is felt.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 bg-surface-container-highest rounded-2xl">
                        <span className="material-symbols-outlined block mb-2 text-primary">brush</span>
                        <h4 className="font-bold text-sm text-primary-container">Brand Identity</h4>
                      </div>
                      <div className="p-6 bg-surface-container-highest rounded-2xl">
                        <span className="material-symbols-outlined block mb-2 text-primary">video_library</span>
                        <h4 className="font-bold text-sm text-primary-container">Impact Content</h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                    <img className="w-full h-full object-cover" alt="Professional camera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAe6pRY620YdskqPypdTTHFLN3hkuChgEp5GBlXCh36oW7hqYLoAIiyQfwPyp5nbmsmPp8FfGHvrEVilbDOIBsosPQB5_RqGRGxlCrsvG702TgkrvknsFhvIn2_m_XEv811fjsREE5oJ1Gq3qpXMPG_gxNBNEvuBVvV9bkLbLwp8rVWzDOdIrdq16up66bY_ZDqpMzngDn-7LnN6z85C2vA1GG7NBCStSpUA2zAysrPVDqlsRmLgfkFuMZTxiaxrHZk1hTcSORmGg" />
                  </div>
                </div>
              </div>

              {/* Phase 04: Delivery */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500">
                    <img className="w-full h-full object-cover" alt="Laptop screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8Jh2B6oRTp9Yov0FqWoszqeSUNdkNxiaeXEYZP4eUFCeFmUAWOF1ki-zYuhS8U7-FB052FQ7a5kb9z5jX2Hs72bgR7Laqrsj22JD2J-BRjHyPbXni9GCZzLtzxt5jnty5CU2-MTWXF835HsVqZ_BTJ3xFb5RRdDkJEtyiKledbpjGi3xe_-nfY_5dDuS5h5ldu61vLeHfB4aDaim7LpQ9kLFsoXL1boC2ViIEQNS6KX1aTybQMFsqgQcaA_4Mk7xA0wjC-JKytA" />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="sticky top-32">
                    <span className="text-8xl font-black text-primary/10 select-none">04</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-container mt-[-2rem] mb-6 tracking-tight font-headline">Professional Delivery</h2>
                    <p className="text-lg text-slate-700 leading-relaxed mb-8 font-body">
                      We deliver high-quality media content suitable for reports, social media, and organizational documentation. Giving you peace of mind crossing the finish line.
                    </p>
                    <div className="bg-primary-container p-8 rounded-3xl text-on-primary">
                      <h4 className="text-xl font-bold mb-4 font-headline">The Result</h4>
                      <p className="text-sm opacity-80 mb-6 font-body">Polished, high-performance visual assets ready for stakeholders.</p>
                      <Link to="/contact" className="block w-full py-4 bg-[#FD8916] text-center text-white rounded-xl font-bold hover:scale-[1.02] transition-transform font-body">Ready to Start?</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-4xl md:text-6xl font-headline font-bold text-primary-container mb-8 tracking-tighter">Your mission deserves <br/>superior execution.</h3>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <Link to="/contact" className="px-10 py-5 bg-primary-container text-white rounded-xl text-lg font-bold shadow-lg hover:shadow-2xl transition-all">Start Project</Link>
              <button className="px-10 py-5 bg-surface-container-high text-primary-container rounded-xl text-lg font-bold hover:bg-surface-container-highest transition-all">Download Portfolio</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full pt-20 pb-10 bg-[#f0fbff] border-t border-slate-100 font-['Plus_Jakarta_Sans']">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6"><img alt="Brandor Logo" className="h-10 w-auto" src="/logo.png" /></div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Brandor is a creative media and branding team dedicated to helping organizations communicate their impact through professional media and strategic storytelling.
            </p>
          </div>
          <div>
            <h4 className="text-[#173b61] font-bold mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/work" className="text-slate-500 hover:text-[#FD8916] transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-[#FD8916] transition-colors text-sm">Services</Link></li>
              <li><Link to="/process" className="text-[#173b61] font-bold text-sm">Our Approach</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-[#FD8916] transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#173b61] font-bold mb-6">Social</h4>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-[#FD8916] transition-colors text-sm" href="#">Instagram</a></li>
              <li><a className="text-slate-500 hover:text-[#FD8916] transition-colors text-sm" href="#">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#173b61] font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>No 1A Asma’u Yakubu St,<br/>Giginyu Junction, Kano State.</li>
              <li>brandorcreativeagency@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-slate-200/50 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} Brandor Creative Agency. All rights reserved.</p>
          <div className="flex gap-4">
             <a href="#" className="hover:text-[#FD8916]">Privacy</a>
             <a href="#" className="hover:text-[#FD8916]">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Process;
