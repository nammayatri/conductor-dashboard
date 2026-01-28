import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'ta';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        'login.title': 'Chennai One',
        'login.subtitle': 'Conductor Dashboard',
        'login.placeholder': 'Enter Mobile Number',
        'login.button': 'Login',
        'login.footer': 'Enter your registered mobile number',
        'login.error.unregistered': 'This number is not registered. Please contact your depot manager.',
        'login.app_desc': 'Chennai One - All-in-one app for bus, metro, train, auto, cab',
        'dashboard.welcome': 'Welcome',
        'dashboard.logout': 'Logout',
        'dashboard.refresh': 'Refresh',
        'stats.today': 'Today',
        'stats.month': 'This Month',
        'stats.tickets': 'Tickets',
        'stats.revenue': 'Revenue',
        'stats.active': 'Active',
        'stats.new_users': 'New Users',
        'stats.bus': 'Bus ',
        'stats.bus_na': 'Bus N/A',
    },
    ta: {
        'login.title': 'சென்னை ஒன்',
        'login.subtitle': 'நடத்துனர் பலகை',
        'login.placeholder': 'கையடக்கத் தொலைபேசி எண்',
        'login.button': 'உள்நுழைய',
        'login.footer': 'உங்கள் பதிவு செய்யப்பட்ட மொபைல் எண்ணை உள்ளிடவும்',
        'login.error.unregistered': 'இந்த எண் பதிவு செய்யப்படவில்லை. உங்கள் டிப்போ மேலாளரைத் தொடர்பு கொள்ளவும்.',
        'login.app_desc': 'சென்னை ஒன் - பேருந்து, மெட்ரோ, ரயில், ஆட்டோ, டாக்ஸி ஆகியவற்றிற்கான ஒரே செயலி',
        'dashboard.welcome': 'வணக்கம்',
        'dashboard.logout': 'வெளியேறு',
        'dashboard.refresh': 'புதுப்பி',
        'stats.today': 'இன்று',
        'stats.month': 'இந்த மாதம்',
        'stats.tickets': 'டிக்கெட்',
        'stats.revenue': 'வருவாய்',
        'stats.active': 'செயலில்',
        'stats.new_users': 'புதிய பயனர்கள்',
        'stats.bus_na': 'பேருந்து N/A',
        'stats.bus': 'பேருந்து ',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
