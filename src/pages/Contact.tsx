import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="bg-surface font-body text-on-surface antialiased scroll-smooth">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-50/70 backdrop-blur-xl shadow-sm">
        <div className="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-sky-900 uppercase">
            <img alt="Brandor Logo" className="h-14 w-auto object-contain" src="/logo.png" />
          </Link>
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 font-manrope tracking-tight font-medium">
            <Link to="/work" className="text-slate-500 hover:text-sky-800 transition-colors">Work</Link>
            <Link to="/services" className="text-slate-500 hover:text-sky-800 transition-colors">Services</Link>
            <Link to="/process" className="text-slate-500 hover:text-sky-800 transition-colors">Process</Link>
            <Link to="/contact" className="text-sky-900 border-b-2 border-orange-500 pb-1">Contact</Link>
          </div>
          <button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-manrope font-semibold hover:scale-[1.02] ease-out duration-300">
            Start a Project
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[716px] flex items-center justify-center pt-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/80 to-surface"></div>
            <img className="w-full h-full object-cover opacity-20" alt="cinematic wide shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIWHB-vCj7fFWKgrKvilr4oM89WwTc1xcCS2J3yCV8VQBEhn3Oja7rNp2LylJx3FKp0blQ1NcSrsM8ER7eWQOcV6d0aVZcfIqhfuFo3XFjXn43rN926vqcL5vBMbg-M3gWwIDGL6CH00JqPUt-ygNhaA_eJzeskg_EBMF9N8zTHE2zBMsZOEiAGpP_Ms8xeSL7oqQ6jPf7EOTrVi06ElV0LzGs-1Q8R71fFOut54CY8UcBtrAVLds8uL3kd55dKWvTgTt7R8SSPQ" />
          </div>
          <div className="relative z-10 max-w-5xl px-8 text-center pt-16 md:pt-0">
            <span className="text-on-tertiary-container font-headline font-bold uppercase tracking-[0.3em] text-sm mb-6 block">Let's Connect</span>
            <h1 className="text-5xl md:text-8xl font-headline font-extrabold text-primary tracking-tighter leading-tight mb-8">
              Let's Open the Door to Your <span className="text-secondary">Brand's Future.</span>
            </h1>
            <div className="w-24 h-1 bg-on-tertiary-container mx-auto rounded-full"></div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="px-8 pb-32 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            {/* Left Side: Contact Info */}
            <div className="lg:col-span-5 space-y-16">
              <div>
                <h2 className="text-3xl font-headline font-bold text-primary mb-12">Reach Out</h2>
                <div className="space-y-10">
                  {/* Contact Item */}
                  <div className="group flex items-start gap-6">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary transition-all group-hover:bg-on-tertiary-container group-hover:text-white">
                      <span className="material-symbols-outlined">alternate_email</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Email</p>
                      <a className="text-lg font-medium text-primary hover:text-on-tertiary-container transition-colors" href="mailto:brandorcreativeagency@gmail.com">brandorcreativeagency@gmail.com</a>
                    </div>
                  </div>
                  {/* Contact Item */}
                  <div className="group flex items-start gap-6">
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary transition-all group-hover:bg-on-tertiary-container group-hover:text-white">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Location</p>
                      <p className="text-lg font-medium text-primary leading-relaxed">No 1A Asma’u Yakubu Street,<br/>Off Lamido Crescent, Giginyu Junction,<br/>Kano State.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold text-primary mb-8">Follow Our Journey</h3>
                <div className="flex gap-4">
                  <a className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">public</span>
                  </a>
                  <a className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">camera</span>
                  </a>
                  <a className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300" href="#">
                    <span className="material-symbols-outlined">movie</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Lead Capture Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-10 md:p-14 rounded-3xl shadow-2xl border border-white/20">
                <form action="#" className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-primary uppercase tracking-wider">Organization Name</label>
                      <input className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-on-tertiary-container transition-all placeholder:text-slate-400" placeholder="Brandor Alliance" type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-primary uppercase tracking-wider">Email Address</label>
                      <input className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-on-tertiary-container transition-all placeholder:text-slate-400" placeholder="hello@company.com" type="email" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-primary uppercase tracking-wider">Requested Service</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <label className="cursor-pointer group">
                        <input className="peer hidden" name="service" type="radio" />
                        <div className="px-4 py-3 text-center rounded-xl bg-surface-container-low border border-transparent peer-checked:bg-primary peer-checked:text-white transition-all group-hover:border-on-tertiary-container">
                          <span className="text-xs font-bold uppercase tracking-tighter">Event Coverage</span>
                        </div>
                      </label>
                      <label className="cursor-pointer group">
                        <input className="peer hidden" name="service" type="radio" />
                        <div className="px-4 py-3 text-center rounded-xl bg-surface-container-low border border-transparent peer-checked:bg-primary peer-checked:text-white transition-all group-hover:border-on-tertiary-container">
                          <span className="text-xs font-bold uppercase tracking-tighter">Media Production</span>
                        </div>
                      </label>
                      <label className="cursor-pointer group">
                        <input className="peer hidden" name="service" type="radio" />
                        <div className="px-4 py-3 text-center rounded-xl bg-surface-container-low border border-transparent peer-checked:bg-primary peer-checked:text-white transition-all group-hover:border-on-tertiary-container">
                          <span className="text-xs font-bold uppercase tracking-tighter">Branding</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-primary uppercase tracking-wider">Your Message</label>
                    <textarea className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-on-tertiary-container transition-all placeholder:text-slate-400 resize-none" placeholder="Tell us about your event or branding goals..." rows={4}></textarea>
                  </div>
                  <button className="w-full bg-on-tertiary-container text-white py-6 rounded-xl font-headline font-bold text-lg uppercase tracking-[0.2em] shadow-lg hover:shadow-xl hover:translate-y-[-2px] active:translate-y-[1px] transition-all duration-300" type="submit">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence / Map Section */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-4xl font-headline font-extrabold text-primary mb-4 tracking-tight">Across Africa & Beyond</h2>
                <p className="text-lg text-on-surface-variant font-light">We are dedicated to helping organizations communicate their impact through professional media, with our roots securely anchored in Kano State.</p>
              </div>
            </div>
            {/* Custom Themed Map Container */}
            <div className="h-[400px] w-full rounded-[2rem] overflow-hidden shadow-inner bg-primary-container relative">
              <img className="w-full h-full object-cover opacity-40 mix-blend-luminosity" alt="world map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw1a2WSOuHdaV_yTo6w0hFoDqbbyH3Ww6kGu2C14X24MJt29t9pLPQ_93OXq0XCLPe5zpunNJhPirAbtjiQ0OkY3vESiuuE0cELE0EhyNmYg96cNQTNH2R4FZQPBX5ojgIGwg2etRPmUUM7ts-6osap4GuRapPW1IsFCugZ3df7KTPZq82fR9I0YHB7Ba9OafsEdfkbHk3FTa3wS0mgj1mfkcoAcvbM1gmssEiv20fqT9v5cJSjjTR7md3R9INRuXxALY-WlG-pA" />
              {/* Pulsing location pin mapping to Africa */}
              <div className="absolute top-[45%] left-[53%] group cursor-pointer z-20">
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-orange-600 border-2 border-white"></span>
                </div>
                <div className="absolute top-0 left-10 glass-panel px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                  <span className="text-sm font-bold text-primary">Kano State HQ</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full pt-24 pb-12 bg-slate-50 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 max-w-screen-2xl mx-auto flex-wrap">
          <div className="text-xl font-bold text-sky-900 mb-8 md:mb-0">
            <img alt="Brandor Logo" className="h-10 w-auto object-contain" src="/logo.png" />
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-manrope tracking-wide mb-8 md:mb-0">
            <a className="text-slate-500 hover:text-orange-500 transition-colors duration-300" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-orange-500 transition-colors duration-300" href="#">Terms of Service</a>
            <a className="text-slate-500 hover:text-orange-500 transition-colors duration-300" href="#">LinkedIn</a>
            <a className="text-slate-500 hover:text-orange-500 transition-colors duration-300" href="#">Instagram</a>
          </div>
          <p className="text-slate-500 font-manrope text-sm tracking-wide text-center">
            © {new Date().getFullYear()} Brandor. Your Ultimate Branding Door.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
