import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getConductorToken, type ConductorTokenResponse } from '../services/api';
import { Globe } from 'lucide-react';

interface LoginPageProps {
    onLoginSuccess: (token: string, conductorData: ConductorTokenResponse | null) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
    const { t, language, setLanguage } = useLanguage();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phoneNumber) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getConductorToken(phoneNumber);
            const token = data.token_no
            onLoginSuccess(token, data);
        } catch (err: any) {
            if (err.message === 'UNREGISTERED') {
                setError(t('login.error.unregistered'));
            } else {
                setError('Login failed. Please try again.');
                console.error(err);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <button
                onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                className="login-language-btn"
            >
                <Globe size={18} />
                <span>{language === 'en' ? 'English' : 'தமிழ்'}</span>
            </button>

            <div className="login-header animate-fade-in">
                <img
                    src="/chennai_one.webp"
                    alt="Chennai One"
                />
                <h1 className="app-title">{t('login.title')}</h1>
                <p className="app-subtitle">{t('login.subtitle')}</p>
            </div>

            <div className="login-card animate-fade-in delay-100">
                <form onSubmit={handleSubmit} className="login-form">

                    <div className="form-group">
                        <div className={`input-wrapper ${error ? 'error' : ''}`}>
                            <input
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder={t('login.placeholder')}
                                className="form-input"
                                disabled={loading}
                            />
                        </div>
                        {error && (
                            <p className="error-message">{error}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !phoneNumber}
                        className="btn-primary"
                    >
                        {loading ? '...' : t('login.button')}
                    </button>

                    <p className="form-footer">
                        {t('login.footer')}
                    </p>
                </form>
            </div>

            <p className="app-description">
                {t('login.app_desc')}
            </p>

        </div>
    );
};
