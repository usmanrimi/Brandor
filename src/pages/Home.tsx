import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAdminStore } from '../store/adminStore';
import { AnimatedSection } from '../components/AnimatedSection';

const Home = () => {
  const store = useAdminStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      store.addSubscriber(email);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-on-tertiary-container selection:text-white pb-0">
      {/* TopNavBar */}
      <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto font-['Manrope'] tracking-tight">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-[#173b61]">
            <img alt="Brandor Logo" className="w-auto object-contain h-12" src="/logo.png" />
          </Link>
          <div className="hidden md:flex items-center gap-10">
            <Link to="/work" className="text-[#173b61] border-b-2 border-[#FD8916] pb-1">Work</Link>
            <Link to="/services" className="text-slate-600 hover:text-[#173b61] transition-colors">Services</Link>
            <Link to="/process" className="text-slate-600 hover:text-[#173b61] transition-colors">Process</Link>
            <Link to="/contact" className="text-slate-600 hover:text-[#173b61] transition-colors">Contact</Link>
          </div>
          <Link to="/contact" className="bg-[#173b61] text-white px-8 py-2.5 rounded-full font-bold hover:opacity-80 transition-all duration-300">Let's Talk</Link>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover grayscale opacity-20" alt="Modern minimalist architectural interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZxYXkhTyDG0uOiwcupCRAlwl6evuKZX7qTNj7h37JhjfL0nsBABUfcAAeE_zd0jcFUWlQu0XpDo3GB0gc5Q94wygarYLrvkmbM2zPB0hIL4WH8psZvUeNGWZiCC5G1pQuzUkzvABya0kM5_kNPn3iZecYLL8DltDQieWlfNsvhEGDXxarruHPL4poW8kIIjyxHYJcRqLYNYfOJSqozgasA3w5wgyu7uabxwatbXmf6upQ99bSOY75YbxYfrNQZEzqdjVck6Mh0w" />
            <div className="absolute inset-0 bg-gradient-to-tr from-surface via-transparent to-surface-container-high/30"></div>
          </div>
          <AnimatedSection className="container mx-auto px-8 relative z-10" delay={0.2}>
            <div className="max-w-4xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-bold tracking-widest uppercase mb-8">Creative Media & Branding</span>
              <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tighter text-primary-container leading-tight mb-8">
                Your Ultimate <span className="text-on-tertiary-container italic font-light cursor-pointer hover:text-[#173b61] transition-colors">Branding</span> Door
              </h1>
              <p className="font-body text-xl md:text-2xl text-slate-600 max-w-2xl leading-relaxed mb-12">
                We specialize in branding, media production, and professional documentation, helping organizations effectively showcase their work, communicate results, and build global visibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/contact" className="bg-on-tertiary-container text-white px-10 py-5 rounded-xl text-lg font-bold shadow-xl shadow-tertiary-container/20 hover:scale-105 transition-all duration-300 text-center">Start Your Project</Link>
                <Link to="/work" className="group flex items-center gap-3 px-10 py-5 rounded-xl border-1.5 border-outline-variant hover:bg-surface-container-highest transition-all duration-300 justify-center">
                  <span className="font-bold text-primary-container">View Portfolio</span>
                  <span className="material-symbols-outlined text-on-tertiary-container">play_circle</span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* Partners Section (Dynamic) */}
        {store.partners.length > 0 && (
          <AnimatedSection className="py-12 bg-white border-y border-outline-variant/20" delay={0.1}>
            <div className="container mx-auto px-8">
               <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Trusted By Leading Organizations</p>
               <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
                 {store.partners.map(p => (
                   <img key={p.id} src={p.logoUrl} alt={p.name} className="h-10 md:h-14 object-contain grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer" title={p.name} />
                 ))}
               </div>
            </div>
          </AnimatedSection>
        )}

        {/* About Section */}
        <AnimatedSection className="py-32 bg-surface-container-low" delay={0.2}>
          <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-7">
              <div className="relative">
                <img className="rounded-3xl w-full h-[600px] object-cover cinematic-shadow" alt="Creative director" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApuC_TMLIrgI-lXjCAM6YFDb291Lfr_WmIM6hjn0oViIDReJ2IY2qzs3eJv5GrUACfgMdVOhTjJ4nEb-MgELeKnlNvWLjzjXDF3BD6GKCJhrLiL13FKdv_kMvQZDUP-ZDIA4DXjVOcy4lptDc4GNTUHdgbnIM__qtjFJ3z216i2e1tvlNz9M0DHwKViQ608BYVK28fAn6e6tmwSjc99WtWpkSNFLQ8jUO0t_r-_q7_m0PSMEprKA8sXjFOPOk2IXeBEm6_kLbYYA" />
                <div className="absolute -bottom-10 -right-10 bg-on-tertiary-container p-12 rounded-2xl hidden lg:block">
                  <span className="text-white text-5xl font-extrabold block mb-2">100+</span>
                  <span className="text-white/80 font-bold uppercase tracking-widest text-xs">Projects Delivered</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-5">
              <h2 className="font-headline text-4xl font-bold text-primary-container mb-8">Capturing Meaningful Impact</h2>
              <p className="text-slate-600 text-lg leading-loose mb-8">
                Brandor works with NGOs, institutions, businesses, and training programs across Africa. We don't just record events—we capture impact, transforming moments into powerful visual stories.
              </p>
              <ul className="space-y-6">
                <li className="flex items-center gap-4 text-primary-container font-semibold">
                  <span className="material-symbols-outlined text-on-tertiary-container">verified_user</span>
                  Professional Event Documentation
                </li>
                <li className="flex items-center gap-4 text-primary-container font-semibold">
                  <span className="material-symbols-outlined text-on-tertiary-container">architecture</span>
                  High-Quality Media Production
                </li>
                <li className="flex items-center gap-4 text-primary-container font-semibold">
                  <span className="material-symbols-outlined text-on-tertiary-container">movie_filter</span>
                  Strong Storytelling Approach
                </li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* Core Expertise */}
        <AnimatedSection className="py-32" delay={0.2}>
          <div className="container mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="font-headline text-5xl font-extrabold text-primary-container mb-4">Our Core Services</h2>
              <p className="text-slate-500 max-w-xl mx-auto">Providing high-end branding and extensive documentation tailored for scaling organizations.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 bg-surface-container-highest rounded-[2rem] p-12 relative overflow-hidden group hover:bg-primary-container transition-all duration-500 cursor-pointer">
                <div className="relative z-10">
                  <span className="material-symbols-outlined text-4xl text-on-tertiary-container mb-6">dynamic_form</span>
                  <h3 className="text-3xl font-bold text-primary-container group-hover:text-white mb-4">Corporate Event Coverage</h3>
                  <p className="text-slate-600 group-hover:text-white/70 max-w-md leading-relaxed">
                    Professional photography and video recording for training programs, conferences, workshops, and community development. We do speaker & participant interviews and capture impact stories.
                  </p>
                </div>
                <span className="absolute right-10 bottom-10 material-symbols-outlined text-9xl opacity-5 group-hover:opacity-20 text-white transition-opacity">fingerprint</span>
              </div>
              <div className="bg-surface-container rounded-[2rem] p-12 group hover:bg-on-tertiary-container transition-all duration-500 cursor-pointer">
                <span className="material-symbols-outlined text-4xl text-on-tertiary-container group-hover:text-white mb-6">videocam</span>
                <h3 className="text-2xl font-bold text-primary-container group-hover:text-white mb-4">Media Production</h3>
                <p className="text-slate-600 group-hover:text-white/70 leading-relaxed">From promotional videos and highlight reels to full documentary-style program coverage that tells engaging core stories.</p>
              </div>
              <div className="md:col-span-3 bg-white rounded-[2rem] p-12 relative overflow-hidden border border-outline-variant/30 group hover:border-on-tertiary-container transition-all duration-500 cursor-pointer">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1">
                    <span className="material-symbols-outlined text-4xl text-on-tertiary-container mb-6">public</span>
                    <h3 className="text-3xl font-bold text-primary-container mb-4">Branding & Creative Services</h3>
                    <p className="text-slate-600 leading-relaxed max-w-2xl">
                      We help organizations and enterprises build strong, recognizable identities. From foundational brand identity development to logo design and creative social media content production.
                    </p>
                  </div>
                  <div className="w-full md:w-1/3">
                    <img className="rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 object-cover" alt="Diverse group collaborating" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoD3gzFcBRzrCJ27SeHEcwM0PYHqw0jU1-xwBoB6NnqvrEIZcyadI9fMqlNKMQbghwmgbwroXZehgQYtXJYe6an2hKUTnLT5yB8hiYxoFFTDgdF_ymZMyfj2QRGmHyLgfs0eRpMxoyuG15_tsngTzz6zdxMLg9IFt_VS5kWKqbvkQDwuSJZWGaZ17Xyt-atxxbtbvin5y8aBjhH81AK0m3e0qAdbINeZTvKaxnu6IzTet5kCwljNeOAO6lV1SQlaZJiEwmI4chIQ" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Dynamic Journal / Portfolio Section */}
        {store.journals.length > 0 && (
           <AnimatedSection className="py-32 bg-primary-container text-white overflow-hidden" delay={0.2}>
             <div className="container mx-auto px-8 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
               <div>
                 <span className="uppercase text-on-tertiary-container font-bold tracking-widest text-sm mb-2 block">Our Journeys</span>
                 <h2 className="font-headline text-5xl font-extrabold mb-4">Journal & Stories</h2>
                 <p className="text-primary-fixed/60">A curated showcase of our most transformative stories and insights.</p>
               </div>
               <Link to="/work" className="text-on-tertiary-container font-bold flex items-center gap-2 hover:gap-4 transition-all">
                 View Portfolio <span className="material-symbols-outlined">arrow_forward</span>
               </Link>
             </div>
             <div className="flex gap-8 px-8 pb-10 overflow-x-auto no-scrollbar snap-x">
                {store.journals.map(j => (
                  <div key={j.id} className="flex-shrink-0 w-80 md:w-[450px] snap-center">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 group cursor-pointer border border-white/10">
                      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={j.title} src={j.imageUrl} />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                      <div className="absolute bottom-8 left-8 right-8">
                        <span className="text-xs font-bold tracking-widest uppercase mb-2 block text-on-tertiary-container">{new Date(j.date).toLocaleDateString()}</span>
                        <h4 className="text-2xl font-bold font-headline mb-2 leading-tight">{j.title}</h4>
                        <p className="text-white/60 text-sm line-clamp-2">{j.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
           </AnimatedSection>
        )}

        {/* Team Section (Dynamic) */}
        {store.team.length > 0 && (
          <AnimatedSection className="py-32 bg-surface" delay={0.2}>
            <div className="container mx-auto px-8">
              <div className="text-center mb-20">
                <span className="uppercase text-[#FD8916] font-bold tracking-widest text-sm mb-2 block">The Minds Behind Brandor</span>
                <h2 className="font-headline text-5xl font-extrabold text-primary-container mb-4">Our Creative Team</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {store.team.map(member => (
                   <div key={member.id} className="group text-center">
                      <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-700 shadow-xl border-4 border-transparent hover:border-[#FD8916]">
                         <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="text-xl font-bold text-primary-container mb-1">{member.name}</h4>
                      <p className="text-slate-500 text-sm uppercase tracking-wider">{member.role}</p>
                   </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Newsletter Subscription */}
        <AnimatedSection className="py-24 bg-surface-container-low" delay={0.2}>
          <div className="container mx-auto px-8">
            <div className="bg-primary-container rounded-[3rem] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 text-white shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[20rem]">mail</span>
              </div>
              <div className="relative z-10 w-full md:w-1/2">
                 <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4 tracking-tight">Stay in the Branding Loop.</h2>
                 <p className="text-white/60 text-lg">Subscribe to our newsletter for insights, strategy drops, and the latest from Brandor.</p>
              </div>
              <div className="relative z-10 w-full md:w-1/2">
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FD8916]"
                    required
                  />
                  <button type="submit" className="bg-[#FD8916] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    {subscribed ? 'Subscribed!' : 'Subscribe'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </AnimatedSection>

      </main>

      {/* Footer */}
      <footer className="w-full pt-20 pb-10 bg-[#f0fbff] dark:bg-slate-950 font-['Plus_Jakarta_Sans'] text-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto">
          <div className="md:col-span-1">
            <div className="text-xl font-bold text-[#173b61] dark:text-white mb-6">
              <img alt="Brandor Logo" className="w-auto object-contain h-10" src="/logo.png" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              Brandor is a creative media and branding team dedicated to helping organizations communicate their impact through professional media and strategic storytelling.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-[#173b61] hover:bg-[#FD8916] hover:text-white transition-all" href="#">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>share</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-[#173b61] hover:bg-[#FD8916] hover:text-white transition-all" href="mailto:brandorcreativeagency@gmail.com">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>alternate_email</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#173b61] dark:text-white mb-6">Capabilities</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Event Coverage</Link></li>
              <li><Link to="/services" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Media Production</Link></li>
              <li><Link to="/services" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Brand Identity</Link></li>
              <li><Link to="/services" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Creative Services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#173b61] dark:text-white mb-6">Agency</h4>
            <ul className="space-y-4">
              <li><Link to="/process" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Our Approach</Link></li>
              <li><Link to="/process" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Why Choose Us</Link></li>
              <li><Link to="/work" className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors">Portfolio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#173b61] dark:text-white mb-6">Contact</h4>
            <p className="text-slate-500 dark:text-slate-400 mb-4">No 1A Asma’u Yakubu Street,<br/>Off Lamido Crescent,<br/>Giginyu Junction, Kano State.</p>
            <p className="text-slate-500 dark:text-slate-400">brandorcreativeagency@gmail.com</p>
            <Link to="/admin" className="text-xs text-[#FD8916] hover:text-[#173b61] transition-colors mt-4 block font-bold">Client & Admin Login</Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 pt-10 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} Brandor Creative Agency. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors" href="#">Terms of Service</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors" href="#">LinkedIn</a>
            <a className="text-slate-500 dark:text-slate-400 hover:text-[#FD8916] transition-colors" href="#">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
