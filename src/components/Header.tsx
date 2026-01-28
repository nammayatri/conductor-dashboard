import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { LogOut, Globe } from 'lucide-react';

interface HeaderProps {
    conductorName: string;
    conductorId: string;
    onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ conductorName, conductorId, onLogout }) => {
    const { language, setLanguage, t } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ta' : 'en');
    };

    return (
        <header className="header-container">
            {/* Background Decorative Circles */}
            <div className="header-bg-circle circle-1"></div>
            <div className="header-bg-circle circle-2"></div>

            <div className="header-content">
                <div className="header-top">
                    <div className="header-brand">
                        <img
                            src="/chennai_one.webp"
                            alt="Chennai One"
                        />
                        <div>
                            <h1 className="header-title">Chennai One</h1>
                            <p className="header-subtitle">{t('login.subtitle')}</p>
                        </div>
                    </div>

                    <div className="header-actions">
                        <button onClick={toggleLanguage} className="header-btn">
                            <Globe size={16} />
                            {language === 'en' ? 'English' : 'தமிழ்'}
                        </button>
                        <button onClick={onLogout} className="header-btn">
                            <LogOut size={16} />
                            {t('dashboard.logout')}
                        </button>
                    </div>
                </div>

                <div className="header-user animate-fade-in">
                    <p className="user-welcome">{t('dashboard.welcome')}</p>
                    <h2 className="user-name">{conductorName}</h2>
                    <p className="user-id">{conductorId}</p>
                </div>
            </div>
        </header>
    );
};
