import { Link } from 'react-router-dom';

const Admin = () => {
  return (
    <div className="font-body text-slate-200 antialiased overflow-x-hidden min-h-screen" style={{ backgroundColor: '#020617' }}>
      {/* SideNavBar Anchor */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-[#173b61] dark:bg-slate-950 flex flex-col py-6 shadow-2xl z-50 font-['Manrope'] text-sm">
        <div className="px-6 mb-10 mt-2">
          <Link to="/">
            <img alt="Brandor Logo" className="w-[80%] h-auto object-contain brightness-110" src="/logo.png" />
          </Link>
        </div>
        <nav className="flex-1 flex flex-col gap-1">
          {/* Active Navigation */}
          <a className="bg-white/10 text-[#FD8916] rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-semibold">Dashboard</span>
          </a>
          <a className="text-slate-300 hover:text-white px-4 py-3 mx-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all" href="#">
            <span className="material-symbols-outlined">insights</span>
            <span>Analytics</span>
          </a>
          <a className="text-slate-300 hover:text-white px-4 py-3 mx-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all" href="#">
            <span className="material-symbols-outlined">folder_special</span>
            <span>Projects</span>
          </a>
          <a className="text-slate-300 hover:text-white px-4 py-3 mx-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all" href="#">
            <span className="material-symbols-outlined">perm_media</span>
            <span>Media Library</span>
          </a>
          <a className="text-slate-300 hover:text-white px-4 py-3 mx-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all" href="#">
            <span className="material-symbols-outlined">groups</span>
            <span>Clients</span>
          </a>
          <a className="text-slate-300 hover:text-white px-4 py-3 mx-2 rounded-lg flex items-center gap-3 hover:bg-white/5 transition-all" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
        </nav>
        <div className="mt-auto px-4 space-y-4">
          <button className="w-full bg-[#FD8916] text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-900/20 hover:scale-[0.98] transition-transform flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            New Campaign
          </button>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-1">
            <a className="text-slate-300 hover:text-white px-4 py-2 flex items-center gap-3 transition-colors text-xs" href="#">
              <span className="material-symbols-outlined text-base">help</span>
              Support
            </a>
            <a className="text-slate-300 hover:text-white px-4 py-2 flex items-center gap-3 transition-colors text-xs" href="#">
              <span className="material-symbols-outlined text-base">logout</span>
              Logout
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 p-8 min-h-screen bg-slate-900/50 flex flex-col">
        {/* Header / Top Bar */}
        <header className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-headline font-extrabold text-white tracking-tighter">Overview</h2>
            <p className="text-slate-400 font-body mt-1">Strategic performance and campaign highlights.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" alt="executive" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxWawVQqJjWP8Rowb65tADGmKBp1QzRKM_dRB5zXLc8C7ujOIN16MSQ06_0WGSq7zDMoycAE8DvxGL9-CWrVyOjlD1TqH9iKmYE3RelyJpchMqD6_8mmkWXVBs_vCkQgaX81q3HG9aoK01wppjkXMxM4WqqDMiX9FrbnQS9X2LvVYBH38-4LheLhq3YtgQhFQFvGRy7ZNEJu5qF0slxOjTkILWdiIRY7s0GUQOsmkB0cDrPf6P4ai_n-H8Pdkq8cRDE2yel5xTMA" />
              <img className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" alt="creative director" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDfwGwzPY9cEBIXI1tljszHaSPi-luDho7vBuiXb7bnk7N23OomWsJWXEjSuh58XVoZDEPKC0LtnMBEkPRUzQ6wU_rnuqKHubIcgDdS1v7hFM310peB8XPy4FxO-kY_E9l0pN4w1A8VxdXCmPjOmAjpZxj51PHJA0wMjlm0A-McJWb4ComiyUFwpsVkIjlbdf7a4mo4l_J1HRD22fGEKactb_NiDZbTCEl0nuzbA_ibpb_YciEdIHU6t3yIGDuica6j2Umt4FO0g" />
              <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">+4</div>
            </div>
            <button className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors">
              <span className="material-symbols-outlined text-white">notifications</span>
            </button>
          </div>
        </header>

        {/* Stats Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="md:col-span-2 bg-gradient-to-br from-[#173b61] to-[#002546] p-8 rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-white/60 text-sm font-bold uppercase tracking-widest">Client Organizations</span>
              <h3 className="text-5xl font-headline font-bold text-white mt-2">128</h3>
            </div>
            <div className="mt-8 flex items-end justify-between">
              <div className="space-y-1">
                <span className="text-[#FD8916] font-bold">+12% growth</span>
                <p className="text-white/40 text-xs">vs last 30 days</p>
              </div>
              <div className="flex gap-1 items-end h-16">
                <div className="w-2 bg-white/10 h-4 rounded-full"></div>
                <div className="w-2 bg-white/20 h-8 rounded-full"></div>
                <div className="w-2 bg-white/30 h-12 rounded-full"></div>
                <div className="w-2 bg-[#FD8916] h-16 rounded-full"></div>
                <div className="w-2 bg-white/40 h-10 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/5">
            <span className="material-symbols-outlined text-[#FD8916] mb-4">visibility</span>
            <span className="block text-slate-400 text-sm font-medium">Page Visits</span>
            <h3 className="text-3xl font-headline font-bold text-white mt-1">84,200</h3>
            <p className="text-emerald-400 text-xs mt-4 flex items-center gap-1 font-bold">
              <span className="material-symbols-outlined text-xs">trending_up</span> 8.4%
            </p>
          </div>
          <div className="bg-slate-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/5">
            <span className="material-symbols-outlined text-[#FD8916] mb-4">mail</span>
            <span className="block text-slate-400 text-sm font-medium">Inbox</span>
            <h3 className="text-3xl font-headline font-bold text-white mt-1">12 New</h3>
            <p className="text-slate-500 text-xs mt-4 font-medium italic">Pending review</p>
          </div>
        </section>

        {/* Dynamic Content Area (Tabs/Sections) */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-auto">
          {/* Portfolio Manager */}
          <div className="xl:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold text-white tracking-tight">Portfolio Manager</h4>
              <button className="text-sm font-bold text-[#FD8916] hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Project Card */}
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-800">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70" alt="Tech project" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4erF5ZN08ELtzoVPgWjU0okvoPJXOaicoNu_FbC2g86mF4VZjt0onQBhYLfl9Cpp_7CyLHBsdr5yDLpoHdlfpKbOghSSv2qddgVKX4AK1MhH9AKI5MlUF61wxCvGenGG70QwVC9o-UW0WmrRNCMOUSP-OKAhGegV23T3-vH6jq8Ks0xBowPpKQBpmryZZV3yT7Z2zNyQHWJ16TN4YSNqHRGvdbBeTH3TUV56-KtoNQxWXWZZAPmo3fPtYfIG88qfLP9hZtKfM5Q" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                  <span className="text-[10px] font-bold text-[#FD8916] uppercase tracking-widest mb-1">Event Coverage</span>
                  <h5 className="text-white font-bold text-lg">Annual Conference</h5>
                </div>
                <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-white text-sm">edit</span>
                </button>
              </div>
              {/* Project Card */}
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-800">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70" alt="Web Design" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-Yeqs0AlJV_BOzXPZfVnpF36JVDV5mwy4hhVG5uV5HsC5UpW2ZnKHkaBxpjFTkbpg8P9WvdRtzrvlBcZsYipPMRRcIes8Gy9cvtNUbWAcaMMMyaZgoXiuuVecoWtQXo4rkZrwIL3G33YW9BviVCoQv2vUdASa72oK9iuh9lepSwFsTF0oQzYJOqMTKSNmflTCxSimeTXetXeGG_i7u6-ea58Vl-UAFn6xZzoao9i-LGb9No-QfEuhbPEp0MD8fhagT69nmuBKuw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                  <span className="text-[10px] font-bold text-[#FD8916] uppercase tracking-widest mb-1">Branding</span>
                  <h5 className="text-white font-bold text-lg">Identity Foundation</h5>
                </div>
                <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-white text-sm">edit</span>
                </button>
              </div>
              {/* Upload New Slot */}
              <div className="border-2 border-dashed border-slate-700 rounded-2xl aspect-[4/5] flex flex-col items-center justify-center hover:border-[#FD8916]/50 hover:bg-white/5 cursor-pointer transition-all group">
                <span className="material-symbols-outlined text-slate-500 text-4xl group-hover:text-[#FD8916] group-hover:scale-110 transition-all">add_circle</span>
                <span className="text-slate-500 font-bold text-xs mt-4 uppercase tracking-wider">New Project</span>
              </div>
            </div>

            {/* Content Editor Snippet */}
            <div className="bg-slate-800/40 border border-white/5 rounded-3xl p-8 mt-12">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h4 className="text-xl font-bold text-white tracking-tight">Landing Page Editor</h4>
                  <p className="text-slate-400 text-sm mt-1">Editing "Hero Section" Live Content</p>
                </div>
                <button className="bg-[#206774] text-white px-6 py-2 rounded-full text-sm font-bold hover:brightness-110 transition-all">Save Changes</button>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Hero Title</label>
                    <input className="w-full bg-slate-900 border-none rounded-xl text-slate-200 focus:ring-1 focus:ring-[#FD8916] font-medium p-4 transition-all" type="text" defaultValue="Your Ultimate Branding Door" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Button CTA</label>
                    <input className="w-full bg-slate-900 border-none rounded-xl text-slate-200 focus:ring-1 focus:ring-[#FD8916] font-medium p-4 transition-all" type="text" defaultValue="Start Project" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Sub-headline Description</label>
                  <textarea className="w-full bg-slate-900 border-none rounded-xl text-slate-200 focus:ring-1 focus:ring-[#FD8916] font-medium p-4 resize-none transition-all" rows={3} defaultValue="We specialize in branding, media production, and professional documentation of corporate programs."></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Message Inbox Side Panel */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold text-white tracking-tight">Message Inbox</h4>
              <span className="bg-[#FD8916]/20 text-[#FD8916] text-[10px] font-bold px-2 py-1 rounded-full">12 UNREAD</span>
            </div>
            <div className="flex flex-col gap-4">
              {/* Inbox Item */}
              <div className="bg-slate-800/40 hover:bg-slate-800/60 p-5 rounded-2xl border border-white/5 cursor-pointer transition-all border-l-4 border-l-[#FD8916]">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-white text-sm">Marcus V.</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">10:45 AM</span>
                </div>
                <p className="text-slate-300 text-xs font-semibold mb-1 truncate">NGO Program Coverage</p>
                <p className="text-slate-500 text-xs line-clamp-2">Looking for full event video recording for our upcoming capacity-building session...</p>
              </div>
              {/* Inbox Item */}
              <div className="bg-slate-800/20 hover:bg-slate-800/40 p-5 rounded-2xl border border-white/5 cursor-pointer transition-all">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-white text-sm">Elena Ross</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Yesterday</span>
                </div>
                <p className="text-slate-300 text-xs font-semibold mb-1 truncate">Feedback on Branding</p>
                <p className="text-slate-500 text-xs line-clamp-2">The latest brand identity development looks incredible. We are ready to move forward.</p>
              </div>
              {/* Inbox Item */}
              <div className="bg-slate-800/20 hover:bg-slate-800/40 p-5 rounded-2xl border border-white/5 cursor-pointer transition-all">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-white text-sm">James Sutherland</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">2 Days Ago</span>
                </div>
                <p className="text-slate-300 text-xs font-semibold mb-1 truncate">Conference Promotional Video</p>
                <p className="text-slate-500 text-xs line-clamp-2">Can we schedule a call to discuss the interview recordings and promotional videos?</p>
              </div>
              <button className="w-full py-4 text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] border border-dashed border-slate-700 rounded-2xl hover:bg-white/5 hover:text-white transition-all">
                View Full Inbox
              </button>
            </div>
          </div>
        </div>

        {/* Footer Anchor */}
        <footer className="mt-16 pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center w-full font-['Plus_Jakarta_Sans'] text-sm pb-12">
          <div className="mb-6 md:mb-0">
            <span className="text-lg font-black text-white">Brandor</span>
            <p className="text-slate-500 mt-2">© {new Date().getFullYear()} Brandor. Your Ultimate Branding Door. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-white transition-opacity underline decoration-[#FD8916] underline-offset-4" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-white transition-opacity underline decoration-[#FD8916] underline-offset-4" href="#">Terms of Service</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Admin;
