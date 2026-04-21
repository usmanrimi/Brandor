import { Link } from 'react-router-dom';

const Portfolio = () => {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-tertiary/20">
      {/* TopNavBar */}
      <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm font-['Manrope'] tracking-tight">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/">
            <img alt="Brandor Logo" className="w-auto object-contain h-14" src="/logo.png" />
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link to="/work" className="text-[#173b61] border-b-2 border-[#FD8916] pb-1">Work</Link>
            <Link to="/services" className="text-slate-600 hover:text-[#173b61] transition-colors">Services</Link>
            <Link to="/process" className="text-slate-600 hover:text-[#173b61] transition-colors">Process</Link>
            <Link to="/contact" className="text-slate-600 hover:text-[#173b61] transition-colors">Contact</Link>
          </div>
          <Link to="/contact" className="bg-primary-container text-white px-8 py-2.5 rounded-xl font-bold hover:opacity-80 transition-all duration-300 ease-out">
            Let's Talk
          </Link>
        </div>
      </nav>

      {/* Cinematic Hero */}
      <header className="relative h-[870px] w-full overflow-hidden flex items-end pb-24">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" alt="Cinematic wide shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF6nypCNx9mfCQ71QDZg0mv9PovsoaZLRrgIdzNhZB14CeUzxWqK8Xy9gRq-4Q3bd2prXJZWqifbamxVBANFxPBsibVyyTvCOm-KXf6jheuSDycKe0NJzwnURXW0OnJnpPsiSGFiZeUFUhsqwZNsyGqjkJQcV_RMYs5eTKUPXMnbezdIGZ7AeGw-i6uzaWe74zPdzFoBAYE6QJ6fxHImXGB8nasHlQjCs3Is0sxjqRqBwpv9NPNcwUXog3sxY-qGAZBybDiHUvKA" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001f26]/80 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-tertiary text-on-tertiary text-xs font-bold tracking-widest mb-6 uppercase">Documented Impact</span>
            <h1 className="font-headline text-6xl md:text-8xl font-extrabold text-white tracking-tighter leading-none mb-8">
              Meaningful Moments.<br/> Visual Stories.
            </h1>
            <p className="text-xl text-white/80 font-light max-w-xl leading-relaxed">
              We help organizations communicate their work effectively through high-quality media production, branding solutions, and strategic storytelling.
            </p>
          </div>
        </div>
      </header>

      {/* Editorial Filter / Category Section */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap gap-8 items-center border-b border-outline-variant/20 pb-8">
          <span className="text-label-sm font-bold text-on-surface-variant uppercase tracking-widest">Filter By</span>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 rounded-full bg-primary-container text-white text-sm font-semibold transition-all">All Projects</button>
            <button className="px-6 py-2 rounded-full hover:bg-surface-container-high text-on-surface-variant text-sm font-semibold transition-all">Event Documentation</button>
            <button className="px-6 py-2 rounded-full hover:bg-surface-container-high text-on-surface-variant text-sm font-semibold transition-all">Media Production</button>
            <button className="px-6 py-2 rounded-full hover:bg-surface-container-high text-on-surface-variant text-sm font-semibold transition-all">Branding Identity</button>
          </div>
        </div>
      </section>

      {/* Main Portfolio Bento Grid */}
      <main className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Project 1: Large Featured */}
            <div className="md:col-span-8 group relative aspect-[16/9] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="NGO Conference" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq7RHLQexOAaGIEwS1iLHxL6siHyd-kPrBkz8dxSStR8r9vTb2qh2IOyNyBZFOktRQpqWL3BGxTyZ5Z9zk1hi36k0aD6xdQthKRyWcEdkhe7IfIQC2ZaPDF2-zb6G0Bw39sCvPI7Cf4Ohj37NNvGvnUhWQC9_Qh1QMih1PHUG0dcEWbzdDcecUe2rPFuCbDdirJIqfK_6GKnN2KUV06NIWZOGbfYtSvjWRTxNBeeG3UsP5dO6OmMIpopIIfclAUjPkIdqsYaMpzA" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xs font-bold tracking-widest uppercase text-tertiary-fixed-dim">Corporate Event Coverage</span>
                <h3 className="text-3xl font-headline font-bold mt-2">Annual Global Conference</h3>
              </div>
            </div>

            {/* Project 2: Vertical Secondary */}
            <div className="md:col-span-4 group relative aspect-[3/4] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Abstract golden light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q477K_hiDvqQhZ5ZaU2QuMz9u9XocwkX6fBTwC2Yalx-dRCZgXQ28TUDMm6BBZQynsJUf0XL6U8sAKhwIm2dIL4OIEH4IjCeO9AuptXzdWGVasYcXoCQVPJ9UwK8jz9bIlYkv3mYY0cUZlgKL7lnUXfDTgMvZwlUP4eYeHfkV3xW0ydKFUXyIBUAaiuKx8hm8ginTLDawhjLHQhnZaBkOAXKlhlZJCPgRmKwcLCz8Buy_wSUnsewY0dLvmf34vIz9e-_PTX-4Q" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-xs font-bold tracking-widest uppercase text-white/70">Media Production</span>
                <h3 className="text-2xl font-headline font-bold text-white mt-2">Impact Documentary</h3>
              </div>
            </div>

            {/* Project 3: Horizontal Middle */}
            <div className="md:col-span-4 group relative aspect-square overflow-hidden rounded-xl bg-surface-container-low">
              <div className="absolute inset-0 p-12 flex flex-col justify-center items-center text-center">
                <span className="material-symbols-outlined text-5xl text-tertiary mb-6">auto_awesome</span>
                <h3 className="text-xl font-headline font-bold text-primary-container">Strategic Storytelling</h3>
                <p className="text-on-surface-variant mt-4 text-sm font-medium">A documentary series highlighting community development initiatives.</p>
                <a className="mt-8 text-sm font-bold text-tertiary uppercase tracking-widest border-b-2 border-tertiary pb-1" href="#">View Case Study</a>
              </div>
            </div>

            {/* Project 4: Large Image */}
            <div className="md:col-span-8 group relative aspect-[16/9] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Development workshop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgXSPHDtkE9bkVnZ6tlEsEPXOVO9rNAdMwFejDuSPv9lfnHnu7P_yTnfkZOoA9mZU_gsjJhNGDr28JLb5Gdpuqqm7kO6M9k7zjRHSNcmIZ9qsUcoHg0Y8wnDHravCari9omMqvyGZlUZzoaOJoYMD2oYyghbh4bGxUyWRlz09OrDsrxukBLxiE39ybcv4wPffSPRneqQgjl9qNoHvlUgMkM9_g8C6Mps3wC10EJVRjQd77NQ94tkV_6GFcsYiCt9aRDUkElWCctA" />
              <div className="absolute inset-0 cinematic-blur bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-white px-8 py-4 rounded-full shadow-xl">
                  <span className="text-primary-container font-bold">Discover Coverage</span>
                </div>
              </div>
            </div>

            {/* Project 5: Split Column */}
            <div className="md:col-span-6 group relative aspect-[4/3] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Institution identity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcizk07U7ad-RWJCMAcrKqEXK9UMhVrtbK0oCXxIfGl7wyZclRCGaJZSndkrQpzUBigLlbNdu5Fdf3Q1DRdwAYLMqRWXupyVuIM63oB5Ix15FuJ2qF8rgK0IupFwj73E0SCdgLv73HsrmkX9GNYZJ3Egm_odMqq5HshKxGPUXBcJcYUNq0w9avLDZbJL0VQERHOyF88AHMAUIwtsJ8knIfLWqeW1W0PFvPThtchpznUnU7mTEqchIRmzqe70NDhRtZPeXg5nr7gg" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="text-xs font-bold tracking-widest uppercase opacity-80">Branding Solutions</span>
                <h3 className="text-2xl font-headline font-bold mt-2">New Identity Foundation</h3>
              </div>
            </div>

            {/* Project 6: Split Column */}
            <div className="md:col-span-6 group relative aspect-[4/3] overflow-hidden rounded-xl">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Training program" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzQ_lgEjxBI_lO0dJ8CfTw4aaC0bbo2wZ6GpMT12wFNU9RJ70ZzdWVPhERzDJyKLYqNYZkCueMVvME-ccEngqNXAMr5OVlEPnI-ZhVSp5COxUYfNb2bf9I2hLxFDCK_66WrcN_OPiuROdHNOPYulwQpVzuPMO29tNStj2IqEzSJbq7OD60nHl2EkKLsXSqZh1curt8H79je5nyNSJakfVtx3nmB2x5XsIgB41RXsjl-YUZVzEYLDltn3SBeW9Y5rv-hghPgwou6A" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="text-xs font-bold tracking-widest uppercase opacity-80">Media Production</span>
                <h3 className="text-2xl font-headline font-bold mt-2">Training Highlight Reel</h3>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Services / Values */}
      <section className="py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3">
              <h2 className="font-headline text-5xl font-extrabold text-primary-container tracking-tighter leading-tight">
                Our Core <br/> Services
              </h2>
              <p className="mt-8 text-on-surface-variant leading-relaxed">
                We believe that every event and every brand has a story worth telling.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-4">
                <span className="text-tertiary font-bold text-4xl opacity-20">01</span>
                <h4 className="text-xl font-headline font-bold text-primary-container">Corporate Event Coverage</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">Professional documentation for training programs, workshops, capacity-building sessions, and seminars.</p>
              </div>
              <div className="space-y-4">
                <span className="text-tertiary font-bold text-4xl opacity-20">02</span>
                <h4 className="text-xl font-headline font-bold text-primary-container">Media Production</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">High-quality event videos, documentary-style coverage, interview recordings, and promotional content.</p>
              </div>
              <div className="space-y-4">
                <span className="text-tertiary font-bold text-4xl opacity-20">03</span>
                <h4 className="text-xl font-headline font-bold text-primary-container">Branding Identity</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">Brand identity development, logo design, creative content production, and visual storytelling.</p>
              </div>
              <div className="space-y-4">
                <span className="text-tertiary font-bold text-4xl opacity-20">04</span>
                <h4 className="text-xl font-headline font-bold text-primary-container">Strategic Storytelling</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">Transforming raw footage and images into meaningful visual narratives built for engagement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-primary-container rounded-3xl p-12 md:p-24 relative overflow-hidden text-center md:text-left">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[30rem] absolute -top-20 -right-20">work</span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8">Ready to effectively communicate your work?</h2>
              <p className="text-white/70 text-lg mb-12 font-light">Join the ranks of organizations who partner with Brandor to capture meaningful moments.</p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/contact" className="bg-[#FD8916] text-white px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 transition-transform text-center">Start a Project</Link>
                <Link to="/services" className="border border-white/30 text-white px-10 py-5 rounded-xl font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-colors text-center">View Capabilities</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full pt-20 pb-10 bg-[#f0fbff] font-['Plus_Jakarta_Sans'] text-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
          <div className="space-y-6">
            <img alt="Brandor Logo" className="w-auto object-contain h-12" src="/logo.png" />
            <p className="text-slate-500 leading-relaxed">Brandor is a creative media and branding team dedicated to helping organizations communicate their impact through professional media and strategic storytelling.</p>
          </div>
          <div>
            <h5 className="font-bold text-[#173b61] mb-6">Explore</h5>
            <ul className="space-y-4">
              <li><Link to="/work" className="text-slate-500 hover:text-[#FD8916] transition-colors">Work</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-[#FD8916] transition-colors">Services</Link></li>
              <li><Link to="/process" className="text-slate-500 hover:text-[#FD8916] transition-colors">Process</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-[#FD8916] transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-[#173b61] mb-6">Contact</h5>
            <ul className="space-y-4">
              <li className="text-slate-500">No 1A Asma’u Yakubu St,<br/>Kano State.</li>
              <li><a className="text-slate-500 hover:text-[#FD8916] transition-colors" href="mailto:brandorcreativeagency@gmail.com">brandorcreativeagency@gmail.com</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-[#173b61] mb-6">Legal</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-[#FD8916] transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="text-slate-500 hover:text-[#FD8916] transition-colors" href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-[#173b61]/5 flex justify-between items-center text-slate-400">
          <p>© {new Date().getFullYear()} Brandor. Your Ultimate Branding Door.</p>
          <div className="flex gap-6">
            <span className="material-symbols-outlined cursor-pointer hover:text-[#FD8916]">language</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-[#FD8916]">dark_mode</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
