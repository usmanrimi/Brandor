import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAdminStore } from '../store/adminStore';

const Admin = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'journal' | 'team' | 'partners' | 'subscribers'>('dashboard');
  const store = useAdminStore();

  const handleAddJournal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    store.addJournal({
      id: Date.now().toString(),
      title: data.get('title') as string,
      excerpt: data.get('excerpt') as string,
      content: data.get('content') as string,
      imageUrl: data.get('imageUrl') as string,
      date: new Date().toISOString()
    });
    e.currentTarget.reset();
  };

  const handleAddTeam = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    store.addTeamMember({
      id: Date.now().toString(),
      name: data.get('name') as string,
      role: data.get('role') as string,
      imageUrl: data.get('imageUrl') as string,
    });
    e.currentTarget.reset();
  };

  const handleAddPartner = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    store.addPartner({
      id: Date.now().toString(),
      name: data.get('name') as string,
      logoUrl: data.get('logoUrl') as string,
    });
    e.currentTarget.reset();
  };

  return (
    <div className="font-body text-slate-200 antialiased overflow-x-hidden min-h-screen" style={{ backgroundColor: '#001c38' }}>
      {/* SideNavBar Anchor */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-[#001429] flex flex-col py-6 shadow-2xl z-50 font-['Manrope'] text-sm">
        <div className="px-6 mb-10 mt-2">
          <Link to="/">
            <img alt="Brandor Logo" className="w-[80%] h-auto object-contain brightness-110" src="/logo.png" />
          </Link>
        </div>
        <nav className="flex-1 flex flex-col gap-1">
          <button onClick={() => setActiveTab('dashboard')} className={`${activeTab === 'dashboard' ? 'bg-white/10 text-[#FD8916]' : 'text-slate-300 hover:bg-white/5'} rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors text-left`}>
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-semibold">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('journal')} className={`${activeTab === 'journal' ? 'bg-white/10 text-[#FD8916]' : 'text-slate-300 hover:bg-white/5'} rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors text-left`}>
            <span className="material-symbols-outlined">article</span>
            <span className="font-semibold">Journals</span>
          </button>
          <button onClick={() => setActiveTab('team')} className={`${activeTab === 'team' ? 'bg-white/10 text-[#FD8916]' : 'text-slate-300 hover:bg-white/5'} rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors text-left`}>
            <span className="material-symbols-outlined">groups</span>
            <span className="font-semibold">Team Members</span>
          </button>
          <button onClick={() => setActiveTab('partners')} className={`${activeTab === 'partners' ? 'bg-white/10 text-[#FD8916]' : 'text-slate-300 hover:bg-white/5'} rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors text-left`}>
            <span className="material-symbols-outlined">handshake</span>
            <span className="font-semibold">Partners</span>
          </button>
          <button onClick={() => setActiveTab('subscribers')} className={`${activeTab === 'subscribers' ? 'bg-white/10 text-[#FD8916]' : 'text-slate-300 hover:bg-white/5'} rounded-lg mx-2 flex items-center gap-3 px-4 py-3 transition-colors text-left`}>
            <span className="material-symbols-outlined">mail</span>
            <span className="font-semibold">Subscribers</span>
          </button>
        </nav>
        <div className="mt-auto px-4 space-y-4">
          <div className="pt-4 border-t border-white/10 flex flex-col gap-1">
            <Link to="/" className="text-slate-300 hover:text-white px-4 py-2 flex items-center gap-3 transition-colors text-xs">
              <span className="material-symbols-outlined text-base">logout</span>
              Exit Dashboard
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 p-8 min-h-screen bg-[#001c38]/50 flex flex-col">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-headline font-extrabold text-white tracking-tighter capitalize">{activeTab}</h2>
            <p className="text-slate-400 font-body mt-1">Full control of your branding website presence.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors flex items-center relative">
              <span className="material-symbols-outlined text-white">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#FD8916] rounded-full"></span>
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
             <div className="bg-[#002546] p-8 rounded-3xl border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
                <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-2">Total Journals</span>
                <span className="text-5xl font-extrabold text-white">{store.journals.length}</span>
             </div>
             <div className="bg-[#002546] p-8 rounded-3xl border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
                <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-2">Team Size</span>
                <span className="text-5xl font-extrabold text-[#FD8916]">{store.team.length}</span>
             </div>
             <div className="bg-[#002546] p-8 rounded-3xl border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
                <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-2">Partners</span>
                <span className="text-5xl font-extrabold text-white">{store.partners.length}</span>
             </div>
             <div className="bg-[#002546] p-8 rounded-3xl border border-white/5 shadow-xl flex flex-col items-center justify-center text-center">
                <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-2">Subscribers</span>
                <span className="text-5xl font-extrabold text-white">{store.subscribers.length}</span>
             </div>
          </section>
        )}

        {/* Journal Tab */}
        {activeTab === 'journal' && (
           <div className="flex gap-8 items-start">
             <div className="w-2/3 bg-[#002546] p-8 rounded-3xl border border-white/5">
                <h3 className="font-bold text-xl mb-6 text-white">Journal Entries</h3>
                <div className="space-y-4">
                  {store.journals.map(j => (
                    <div key={j.id} className="flex justify-between items-center bg-[#001429] p-4 rounded-xl border border-white/5">
                      <div className="flex gap-4 items-center">
                        <img src={j.imageUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
                        <div>
                           <h4 className="font-bold text-white">{j.title}</h4>
                           <p className="text-xs text-slate-400">{new Date(j.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <button onClick={() => store.deleteJournal(j.id)} className="text-red-400 hover:text-red-300 material-symbols-outlined p-2">delete</button>
                    </div>
                  ))}
                  {store.journals.length === 0 && <p className="text-slate-500 italic">No journals found.</p>}
                </div>
             </div>
             <div className="w-1/3 bg-[#002546] p-8 rounded-3xl border border-white/5">
                <h3 className="font-bold text-xl mb-6 text-white">Add New Post</h3>
                <form onSubmit={handleAddJournal} className="space-y-4">
                  <input name="title" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Title" required />
                  <input name="excerpt" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Short Excerpt" required />
                  <input name="imageUrl" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Image URL" required />
                  <textarea name="content" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm h-32" placeholder="Full Content" required></textarea>
                  <button className="w-full py-3 bg-[#FD8916] rounded-xl font-bold text-white hover:opacity-90">Publish Journal</button>
                </form>
             </div>
           </div>
        )}

        {/* Team Tab */}
        {activeTab === 'team' && (
           <div className="flex gap-8 items-start">
             <div className="w-2/3 grid grid-cols-2 gap-4">
                {store.team.map(t => (
                  <div key={t.id} className="bg-[#002546] p-6 rounded-3xl border border-white/5 flex items-center justify-between gap-4">
                     <div className="flex items-center gap-4">
                        <img src={t.imageUrl} alt={t.name} className="w-16 h-16 rounded-full object-cover" />
                        <div>
                          <h4 className="font-bold text-white">{t.name}</h4>
                          <span className="text-xs text-[#FD8916]">{t.role}</span>
                        </div>
                     </div>
                     <button onClick={() => store.deleteTeamMember(t.id)} className="text-slate-500 hover:text-red-400 material-symbols-outlined">delete</button>
                  </div>
                ))}
             </div>
             <div className="w-1/3 bg-[#002546] p-8 rounded-3xl border border-white/5">
                <h3 className="font-bold text-xl mb-6 text-white">Add Team Member</h3>
                <form onSubmit={handleAddTeam} className="space-y-4">
                  <input name="name" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Full Name" required />
                  <input name="role" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Role / Position" required />
                  <input name="imageUrl" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Profile Image URL" required />
                  <button className="w-full py-3 bg-[#FD8916] rounded-xl font-bold text-white hover:opacity-90">Add Member</button>
                </form>
             </div>
           </div>
        )}

        {/* Partners Tab */}
        {activeTab === 'partners' && (
           <div className="flex gap-8 items-start">
             <div className="w-2/3 bg-[#002546] p-8 rounded-3xl border border-white/5">
                <h3 className="font-bold text-xl mb-6 text-white">Our Partners & Clients</h3>
                <div className="grid grid-cols-3 gap-6">
                  {store.partners.map(p => (
                    <div key={p.id} className="bg-[#001429] p-6 rounded-xl border border-white/5 text-center relative group">
                       <img src={p.logoUrl} alt={p.name} className="w-16 h-16 object-contain mx-auto mb-4 grayscale group-hover:grayscale-0 transition-all" />
                       <h4 className="font-semibold text-xs text-white opacity-80 truncate">{p.name}</h4>
                       <button onClick={() => store.deletePartner(p.id)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-red-500 text-white p-1 rounded-full text-xs">X</button>
                    </div>
                  ))}
                </div>
             </div>
             <div className="w-1/3 bg-[#002546] p-8 rounded-3xl border border-white/5">
                <h3 className="font-bold text-xl mb-6 text-white">Add Partner Logo</h3>
                <form onSubmit={handleAddPartner} className="space-y-4">
                  <input name="name" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Partner Name" required />
                  <input name="logoUrl" className="w-full bg-[#001429] border-none rounded-xl p-3 text-white text-sm" placeholder="Logo Image URL" required />
                  <button className="w-full py-3 bg-[#FD8916] rounded-xl font-bold text-white hover:opacity-90">Add Partner</button>
                </form>
             </div>
           </div>
        )}

        {/* Subscribers Tab */}
        {activeTab === 'subscribers' && (
           <div className="w-full bg-[#002546] p-8 rounded-3xl border border-white/5">
              <h3 className="font-bold text-xl mb-6 text-white">Newsletter Newsletter ({store.subscribers.length})</h3>
              <div className="bg-[#001429] rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-[#173b61]/50 text-slate-400 font-bold uppercase text-xs">
                    <tr><th className="p-4">Email</th><th className="p-4">Subscribed Date</th><th className="p-4 text-right">Actions</th></tr>
                  </thead>
                  <tbody>
                    {store.subscribers.map((s) => (
                      <tr key={s.id} className="border-t border-white/5 hover:bg-white/5">
                        <td className="p-4">{s.email}</td>
                        <td className="p-4">{new Date(s.date).toLocaleDateString()}</td>
                        <td className="p-4 text-right">
                          <button onClick={() => store.deleteSubscriber(s.id)} className="text-red-400 hover:text-red-300">Remove</button>
                        </td>
                      </tr>
                    ))}
                    {store.subscribers.length === 0 && (
                      <tr><td colSpan={3} className="p-8 text-center text-slate-500">No subscribers yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
           </div>
        )}

      </main>
    </div>
  );
};

export default Admin;
