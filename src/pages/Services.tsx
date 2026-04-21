import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-tertiary-fixed selection:text-on-tertiary-fixed">
      {/* Top Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-sm font-['Manrope'] tracking-tight">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-[#173b61] dark:text-white">
            <img alt="Brandor Logo" className="h-10 w-auto object-contain" src="/logo.png" />
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/work" className="text-slate-600 dark:text-slate-400 hover:text-[#173b61] dark:hover:text-white transition-colors">Work</Link>
            <Link to="/services" className="text-[#173b61] dark:text-white border-b-2 border-[#FD8916] pb-1">Services</Link>
            <Link to="/process" className="text-slate-600 dark:text-slate-400 hover:text-[#173b61] dark:hover:text-white transition-colors">Process</Link>
            <Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-[#173b61] dark:hover:text-white transition-colors">Contact</Link>
            <Link to="/contact" className="ml-4 px-6 py-2 bg-primary-container text-on-primary rounded-xl font-bold hover:opacity-80 transition-all duration-300">Let's Talk</Link>
          </div>
          <button className="md:hidden material-symbols-outlined text-primary-container">menu</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[819px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Cinematic Abstract" className="w-full h-full object-cover grayscale opacity-40" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnOEytceyTcyIJc6w8SOnQce2740dmpQGr8jaG6R1-XmXAbyKr34jVy58zvYMKwNGXRe8ywUDogxoaQRUBsMqi0bJCEh4pHuwJZHMEWCodeAvoHDQbtx17PbVCk-zr8zurhAo60Psn6bWwCIHZAx767WLwQoXcbxsp-11LG1nsBHM-M7jlsOgQYhyWMXP48Q3ASFnjg1dwSxJlvJ-sGVV_u3O0jH3Yx3F95UJ7fvAXn5lqu9L4wICacU8DL6_w7Fet_ZgQAFJlSQ" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-sm font-bold mb-6 uppercase tracking-widest text-xs">Our Core Services</span>
          <h1 className="text-6xl md:text-8xl font-headline font-extrabold tracking-tighter text-primary-container mb-8 leading-none">
            Documenting <br/><span className="text-secondary">Impact.</span>
          </h1>
          <p className="max-w-xl text-xl text-slate-600 font-body leading-relaxed">
            We provide high-quality media production, branding solutions, and strategic storytelling tailored for NGOs, institutions, businesses, and training programs across Africa.
          </p>
        </div>
      </header>

      {/* Service Section: Corporate Event Coverage */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="flex items-center gap-4">
                <span className="w-12 h-px bg-tertiary"></span>
                <span className="font-label font-bold text-tertiary uppercase tracking-widest text-xs">Service 01</span>
              </div>
              <h2 className="text-5xl font-headline font-bold text-primary tracking-tight">Corporate Event <br/>Coverage.</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                We provide professional documentation for training programs, workshops, conferences, capacity-building sessions, seminars, and community development events.
              </p>
              {/* Features List */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-bold text-slate-700">
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Professional Photography</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Full Event Video</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Speaker Interviews</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Participant Interviews</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Behind-the-Scenes Action</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-secondary">check</span> Impact Storytelling</li>
              </ul>
            </div>
            <div className="w-full lg:w-1/2 relative aspect-square">
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
                <img alt="Professional corporate coverage" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJMHQYoq98WtIrp52b_6ZSWl25D7JUKgSxYado_9uTcHQgnUxeLn-2hyrs48hlkYz-hhUdCF8ebfymYupacI505AbyayBtcoMyAv9q93P-SHPX1dOOtJgbgc0IfvARlesoJFAL-P9gjitml01qKkdeZILb7zEHqzNaxcNOyhWjxB2_xDwr_pK33JwyLG8sWGzlxbM-QsxsxTkO3jtHvJjin8jtXVS8-qfR_lsf08EAaJ78TXA7BcMiRxdGMbVJokH8OPOd6-wOfw" />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 glass-effect rounded-2xl shadow-xl max-w-xs border border-white/20">
                <p className="font-headline italic text-primary font-bold">"Showcase your work and communicate results effectively to donors and partners."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section: Media Production */}
      <section className="relative min-h-screen flex items-center py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Film Set" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3YGedD6Ez6HCcDWL_GTDJmZuVCNnIke20UMvSlQ49RcnpQfHa6GB2GPA58S0T6umrIb1otGFF0GGbVmNTLBWE_mg6T4n575zJTTEzH8FY0huzpL7DYr2kLIB2SQ_mNmPxHOxfIPcUZoRmLL_eWRFg1xFsMaWjG66CL6hEqNRXDmjaFaKXJWRAkjpr3R3tGPy59GXy-5UD-rrgW-0OGdt5tIpo7Z1XIQqRP_pPdYOez2Hehq-NWd5muyPq6F-lvUoVCbanyF1oDw" />
          <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="font-label font-bold text-on-tertiary-container mb-4 block tracking-widest text-xs uppercase">Service 02</span>
              <h2 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tighter mb-8 leading-tight">High-Quality <br/>Media Production.</h2>
              <p className="text-xl text-white/80 leading-relaxed mb-12">
                Our goal is to turn events and programs into engaging visual content that tells the full story. We handle all elements from conception to post-production rendering.
              </p>
              <div className="space-y-6">
                 {/* Production Services List */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                   <li className="flex gap-4">
                     <span className="material-symbols-outlined text-tertiary-fixed shrink-0">movie</span>
                     <div><h4 className="font-bold">Event Videos</h4></div>
                   </li>
                   <li className="flex gap-4">
                     <span className="material-symbols-outlined text-tertiary-fixed shrink-0">record_voice_over</span>
                     <div><h4 className="font-bold">Documentary Coverage</h4></div>
                   </li>
                   <li className="flex gap-4">
                     <span className="material-symbols-outlined text-tertiary-fixed shrink-0">mic</span>
                     <div><h4 className="font-bold">Interview Recordings</h4></div>
                   </li>
                   <li className="flex gap-4">
                     <span className="material-symbols-outlined text-tertiary-fixed shrink-0">campaign</span>
                     <div><h4 className="font-bold">Promotional Videos</h4></div>
                   </li>
                   <li className="flex gap-4">
                     <span className="material-symbols-outlined text-tertiary-fixed shrink-0">star</span>
                     <div><h4 className="font-bold">Highlight Reels</h4></div>
                   </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="space-y-4 pt-12">
                <div className="aspect-[4/5] rounded-xl overflow-hidden glass-effect p-1">
                  <img alt="Production Detail" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGAg4y7gdjMUIb2OXfqL4E3ftFw9orK8sDX2XckE7ZQOv2PYeZRoVvd3dSttEKJBw7MzyjnMQWeRgJyUuIXnffHV56C1VYCY4G789enOHbCauhObfIwmmrLc5Ud9vXyQ7CwJ1yJV6d3Kp-J7hE8eIjxs5SoH3qmAr3x9BCEEyQDFknBpLn7gmYNGmA2DR2QGPhGyVkwbwa1MCpacLTBpyGri3fJp5bgVU_ja9cHDjLw_OWVyJ8fwkKQQqG8sK_0V8KYyiiymwE9A" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden glass-effect p-1">
                  <img alt="Editor" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByicS_5CkUdz0lDWcAkdNLyiiWRuKWEfj0uVxgtWgBvmC4SPM2WZr7iPrkbS1TnTZWpu5B3EROzrGChVP7zLTIg4jXfGP_j66PU3NFVvXLJOmk1ufALCnvPKk-E0PPIxWlVpEmOWNcNK6Vh5NPZSBct4lnuKgnoL1UE0TnTHlTn8j-pPkmTfmSS0Y5KoAZPEyhxL5qK8VdI3-k486Y2to_dfdbD4ZHKPj-eVqCo6-e91t4-eh6R_baTTdMa3jjCScZMAHUHLFnKw" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-xl overflow-hidden glass-effect p-1">
                  <img alt="On Set" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwXFWEdtLefu0ooMmhtZsusyCqJ-ynMiKsr1hP8QelzMH6PQ5mnZP9FU4OyLt-CKdLsoEtDL6ww6PrwyQ41QpVTY2HTUhM-VrOCer48LH6ARMC0Rd7jpF2xXh83WkwFyRIVAH_mJed6QS4YVIsLV55n_xL-_dC7Pbd_GjGrybhkp00Kcp-O4yM5RzGlGew8x2HgP9VBjcIC1xdomA36OMYspYXpDTT0oSST8T8chIPqWxEsiHIadYl7jgOlI3gqeU21LEDzzpMBg" />
                </div>
                <div className="aspect-[4/5] rounded-xl overflow-hidden glass-effect p-1">
                  <img alt="Final Frame" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_vITRX5E1ZKeb6IAV9pxtYbI55IzyrJMrjwSAl13fXCkjV8qJAg4cCyIKqUBgi-DX5qmEETuIBCi4qTHIN78qcoFPOpJihKCA80GZX61jjYeGDquEc0VIFDpSREEb4882h5F6rADiKr6sYa771uFgujapwJ5Hz9BfhSt0ASCWHhT7MvtqSSDsf-1eoy9jNLx_XyMzevt8kxTG2k46AxkT5sMivz5_Ed-jnAmAGyXzKOiEIDrv4gvGTtrLE741HLeggv4g-rOjtQ" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section: Branding & Creative Services */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <span className="font-label font-bold text-secondary tracking-widest text-xs uppercase">Service 03</span>
              <h2 className="text-5xl font-headline font-bold text-primary tracking-tight">Branding & <br/>Creative Services.</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Brandor supports organizations and businesses in building a strong and recognizable identity. We handle the aesthetics so you can focus on the mission.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-primary font-bold">
                  <span className="material-symbols-outlined text-[#FD8916]">check_circle</span>
                  Brand Identity Development
                </li>
                <li className="flex items-center gap-4 text-primary font-bold">
                  <span className="material-symbols-outlined text-[#FD8916]">check_circle</span>
                  Logo Design
                </li>
                <li className="flex items-center gap-4 text-primary font-bold">
                  <span className="material-symbols-outlined text-[#FD8916]">check_circle</span>
                  Creative Content Production
                </li>
                 <li className="flex items-center gap-4 text-primary font-bold">
                  <span className="material-symbols-outlined text-[#FD8916]">check_circle</span>
                  Social Media Branding
                </li>
                 <li className="flex items-center gap-4 text-primary font-bold">
                  <span className="material-symbols-outlined text-[#FD8916]">check_circle</span>
                  Visual Storytelling
                </li>
              </ul>
              <button className="px-8 py-4 bg-[#FD8916] text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300">Request Branding Quote</button>
            </div>
            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
              <img alt="Design Studio" className="w-full aspect-[4/3] object-cover rounded-xl shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHfpIM4e7fUAFlQ2hAZprK8Q4UAHsFNmFTmBcv27zUs_BbuhyZPBDckUutxtYm_g9p0nXtIipeHgJboGecnwCPvvK4G-Kt1TBZMekRbLdPl9zdrWjhbEkhnvO4NYoNRIG5ijYFiQSIkEEAHs4RgcDYdB1bPp_rK_UyF93yFRL8Ao6W6Rb1E15JZiBPa9-g911Nj2AYoZyo7mH_Ejlwom7IOq5PJXPhIE764lmW_GTAjSa7vEvbaXcnlK21Z2JvOJIHPoFFf12skg" />
              <img alt="Speaker" className="w-full aspect-[4/3] object-cover rounded-xl shadow-lg mt-8 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTkC_etl6iamgvGuSlZD8KrBjdwwPQX6WYZ1NqHi1-RGot-44Uo3kcMk5Q3XzlkPRFyJSYVZu6E2XNuJjPLH141nvrG31DynxE2laKVdgvUUmOTj3axBdNewVbpik938LT-0wLuXCkh7FkTVDwo6EBqZBXQ4TW9eqrxgCw74pXFBCd0-eZkb3EF-V9sRgnN2_l5eslSwq7Te1WbCC6Kp8_oMfk-kVkBpabHfUPpnZ4yBAwQ4hwi0CUWRnNASiYActkUTSKouxUjw" />
              <img alt="Social Media Content" className="w-full aspect-[4/3] object-cover rounded-xl shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBDK0mpsoOKgmDeFDxIkMpmpR3EFRgwhYc3mxWHWInnzGMqYvV_o9u-Up7vBFjPjKsEx93IUa4Y-3sepQaZY__CuWR8eVHlvn6WwPbRaynKRmrXVQOow8Jv2E5EpBaebjWg66cm8BtaMV-PltRzNu74b7tp2mF1CxjpOZrlXR5JgCquY0vTLAj4cjGnCP9x4MHqJ-K5CmOBiQZ_AtQvDt4DmSQYGlvmZ8ijXCI0DVIzJI9aJIo2SXsrh69IQXL9GsH0n7hjIXijg" />
              <img alt="Award" className="w-full aspect-[4/3] object-cover rounded-xl shadow-lg mt-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGxFPyjXgH6PRAnXE969-QLhPs7PN3BMpc4Fh4QkLague_Enow2u1_o8SG7j95Gy4Qys2rnYXJZjiQVI7sfKfxr0vbmeWVmWnTpHvVQ28dq5T65cGbtd81rdPL97xlqBOp3_czqaWHh0Ud9bxe1AR82cog1nlSUYnMEb9w_Tnsm217mFNycBLZOy6vhbtCk27QJr_sChx_MIy-xa7tEC9DqaMFXIsGRC6CuYebda5K_N3d7evGubqplhDJK-JWGSOqdcBos_0kow" />
            </div>
          </div>
        </div>
      </section>

      {/* Narrative CTA Section */}
      <section className="py-32 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <svg className="w-full h-full fill-white" viewBox="0 0 100 100">
            <circle cx="100" cy="50" r="50"></circle>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-white mb-8 tracking-tighter">Your mission deserves <br/>to be seen clearly.</h2>
          <p className="text-xl text-primary-fixed leading-relaxed mb-12">
            Let's help your organization communicate its work effectively through high-quality media production, branding solutions, and strategic storytelling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="px-10 py-5 bg-white text-primary font-bold rounded-xl text-xl hover:bg-surface-container-high transition-colors">Contact Us Now</Link>
            <Link to="/work" className="px-10 py-5 border-2 border-white/30 text-white font-bold rounded-xl text-xl hover:bg-white/10 transition-colors">View Our Portfolio</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full pt-20 pb-10 bg-[#f0fbff] dark:bg-slate-950 font-['Plus_Jakarta_Sans'] text-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
          <div className="col-span-1 md:col-span-2">
            <div className="text-xl font-bold text-[#173b61] dark:text-white mb-6">
              <img alt="Brandor Logo" className="h-8 w-auto object-contain" src="/logo.png" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-8">
              A trusted creative media partner for organizations and businesses across Africa, delivering professional branding, storytelling, and media documentation.
            </p>
            <div className="flex gap-6">
              <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors font-bold" href="#">Instagram</a>
              <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors font-bold" href="#">LinkedIn</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#173b61] dark:text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/work" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Work</Link></li>
              <li><Link to="/services" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Services</Link></li>
              <li><Link to="/process" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Process</Link></li>
              <li><Link to="/contact" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#173b61] dark:text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
               <li>No 1A Asma’u Yakubu Street,<br/>Off Lamido Crescent,<br/>Giginyu Junction, Kano State.</li>
               <li>brandorcreativeagency@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 text-center md:text-left text-slate-500 flex flex-col md:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} Brandor. Your Ultimate Branding Door.</p>
          <div className="flex gap-4 opacity-80">
             <a href="#">Privacy Policy</a>
             <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Services;
