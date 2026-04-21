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

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroBgImage: string;
  contactEmail: string;
  contactAddress: string;
  socialInstagram: string;
  socialLinkedIn: string;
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

const defaultSettings: SiteSettings = {
  heroTitle: "Your Ultimate Branding Door",
  heroSubtitle: "We specialize in branding, media production, and professional documentation, helping organizations effectively showcase their work, communicate results, and build global visibility.",
  heroCta: "Start Your Project",
  heroBgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZxYXkhTyDG0uOiwcupCRAlwl6evuKZX7qTNj7h37JhjfL0nsBABUfcAAeE_zd0jcFUWlQu0XpDo3GB0gc5Q94wygarYLrvkmbM2zPB0hIL4WH8psZvUeNGWZiCC5G1pQuzUkzvABya0kM5_kNPn3iZecYLL8DltDQieWlfNsvhEGDXxarruHPL4poW8kIIjyxHYJcRqLYNYfOJSqozgasA3w5wgyu7uabxwatbXmf6upQ99bSOY75YbxYfrNQZEzqdjVck6Mh0w",
  contactEmail: "brandorcreativeagency@gmail.com",
  contactAddress: "No 1A Asma’u Yakubu St, Kano State.",
  socialInstagram: "#",
  socialLinkedIn: "#"
};

const getLocal = <T>(key: string, fallback: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (e) {
    return fallback;
  }
};

const setLocal = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('local-storage'));
  } catch (e) {
    console.error("Storage error", e);
    alert("Local storage limit reached. Please delete some images to add more.");
  }
};

export const useAdminStore = () => {
  const [journals, setJournals] = useState<Journal[]>(() => getLocal('brandor_journals', defaultJournals));
  const [team, setTeam] = useState<TeamMember[]>(() => getLocal('brandor_team', defaultTeam));
  const [partners, setPartners] = useState<Partner[]>(() => getLocal('brandor_partners', defaultPartners));
  const [subscribers, setSubscribers] = useState<Subscriber[]>(() => getLocal('brandor_subscribers', []));
  const [settings, setSettings] = useState<SiteSettings>(() => getLocal('brandor_settings', defaultSettings));

  useEffect(() => {
    const handleStorage = () => {
      setJournals(getLocal('brandor_journals', defaultJournals));
      setTeam(getLocal('brandor_team', defaultTeam));
      setPartners(getLocal('brandor_partners', defaultPartners));
      setSubscribers(getLocal('brandor_subscribers', []));
      setSettings(getLocal('brandor_settings', defaultSettings));
    };
    window.addEventListener('local-storage', handleStorage);
    return () => window.removeEventListener('local-storage', handleStorage);
  }, []);

  const addJournal = (j: Journal) => setLocal('brandor_journals', [j, ...journals]);
  const deleteJournal = (id: string) => setLocal('brandor_journals', journals.filter(j => j.id !== id));

  const addTeamMember = (t: TeamMember) => setLocal('brandor_team', [...team, t]);
  const deleteTeamMember = (id: string) => setLocal('brandor_team', team.filter(t => t.id !== id));

  const addPartner = (p: Partner) => setLocal('brandor_partners', [...partners, p]);
  const deletePartner = (id: string) => setLocal('brandor_partners', partners.filter(p => p.id !== id));

  const addSubscriber = (email: string) => {
    if (!subscribers.find(s => s.email === email)) {
      setLocal('brandor_subscribers', [{ id: Date.now().toString(), email, date: new Date().toISOString() }, ...subscribers]);
    }
  };
  const deleteSubscriber = (id: string) => setLocal('brandor_subscribers', subscribers.filter(s => s.id !== id));

  const updateSettings = (newSettings: SiteSettings) => setLocal('brandor_settings', newSettings);

  return {
    journals, addJournal, deleteJournal,
    team, addTeamMember, deleteTeamMember,
    partners, addPartner, deletePartner,
    subscribers, addSubscriber, deleteSubscriber,
    settings, updateSettings
  };
};

export const compressImage = (file: File, maxWidth = 800): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};
