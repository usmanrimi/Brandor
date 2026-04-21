import { useState, useEffect } from 'react';

export interface Journal {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}

// Initial Data
const defaultJournals: Journal[] = [
  { id: '1', title: 'The Power of Visual Storytelling', excerpt: 'How we capture true impact.', content: 'Full content here...', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHfpIM4e7fUAFlQ2hAZprK8Q4UAHsFNmFTmBcv27zUs_BbuhyZPBDckUutxtYm_g9p0nXtIipeHgJboGecnwCPvvK4G-Kt1TBZMekRbLdPl9zdrWjhbEkhnvO4NYoNRIG5ijYFiQSIkEEAHs4RgcDYdB1bPp_rK_UyF93yFRL8Ao6W6Rb1E15JZiBPa9-g911Nj2AYoZyo7mH_Ejlwom7IOq5PJXPhIE764lmW_GTAjSa7vEvbaXcnlK21Z2JvOJIHPoFFf12skg', date: new Date().toISOString() }
];

const defaultTeam: TeamMember[] = [
  { id: '1', name: 'Usman Rimi', role: 'Creative Director', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxWawVQqJjWP8Rowb65tADGmKBp1QzRKM_dRB5zXLc8C7ujOIN16MSQ06_0WGSq7zDMoycAE8DvxGL9-CWrVyOjlD1TqH9iKmYE3RelyJpchMqD6_8mmkWXVBs_vCkQgaX81q3HG9aoK01wppjkXMxM4WqqDMiX9FrbnQS9X2LvVYBH38-4LheLhq3YtgQhFQFvGRy7ZNEJu5qF0slxOjTkILWdiIRY7s0GUQOsmkB0cDrPf6P4ai_n-H8Pdkq8cRDE2yel5xTMA' },
];

const defaultPartners: Partner[] = [
  { id: '1', name: 'Global NGO Partners', logoUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uhR6loLJXkGxBcK05Qj_6y66Zuj26xGvivnqInILnJUaIXgwtF-KplmusDXqv-ZxTIV23Y5smT4Ctzk50sABMo6L2GinQFEiQVP8l3gaFN-M__CvACBRIYK9Uf7V1J34Q08aaNuo0zEhImCVK6W2_EblL6h1WWycEEH7PqkErC07F-D4QQLmPkUKu0bhJBr7N2QiyWC-0WIVENzvdE6YN9vTQ_09i98-mpdS2BhznIMPTQVlI4-ruhhXX2n1Wy6-FSpEvk0BhD-' }
];

const getLocal = <T>(key: string, fallback: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
};

const setLocal = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event('local-storage'));
};

export const useAdminStore = () => {
  const [journals, setJournals] = useState<Journal[]>(() => getLocal('brandor_journals', defaultJournals));
  const [team, setTeam] = useState<TeamMember[]>(() => getLocal('brandor_team', defaultTeam));
  const [partners, setPartners] = useState<Partner[]>(() => getLocal('brandor_partners', defaultPartners));
  const [subscribers, setSubscribers] = useState<Subscriber[]>(() => getLocal('brandor_subscribers', []));

  useEffect(() => {
    const handleStorage = () => {
      setJournals(getLocal('brandor_journals', defaultJournals));
      setTeam(getLocal('brandor_team', defaultTeam));
      setPartners(getLocal('brandor_partners', defaultPartners));
      setSubscribers(getLocal('brandor_subscribers', []));
    };
    window.addEventListener('local-storage', handleStorage);
    return () => window.removeEventListener('local-storage', handleStorage);
  }, []);

  const addJournal = (j: Journal) => setLocal('brandor_journals', [...journals, j]);
  const deleteJournal = (id: string) => setLocal('brandor_journals', journals.filter(j => j.id !== id));

  const addTeamMember = (t: TeamMember) => setLocal('brandor_team', [...team, t]);
  const deleteTeamMember = (id: string) => setLocal('brandor_team', team.filter(t => t.id !== id));

  const addPartner = (p: Partner) => setLocal('brandor_partners', [...partners, p]);
  const deletePartner = (id: string) => setLocal('brandor_partners', partners.filter(p => p.id !== id));

  const addSubscriber = (email: string) => {
    if (!subscribers.find(s => s.email === email)) {
      setLocal('brandor_subscribers', [...subscribers, { id: Date.now().toString(), email, date: new Date().toISOString() }]);
    }
  };
  const deleteSubscriber = (id: string) => setLocal('brandor_subscribers', subscribers.filter(s => s.id !== id));

  return {
    journals, addJournal, deleteJournal,
    team, addTeamMember, deleteTeamMember,
    partners, addPartner, deletePartner,
    subscribers, addSubscriber, deleteSubscriber
  };
};
