import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getConductorStats, type ConductorStats, type ConductorTokenResponse } from '../services/api';
import { Header } from './Header';
import { StatCard } from './StatCard';
import { FileText, DollarSign, BarChart3, TrendingUp, Users, RefreshCw } from 'lucide-react';

interface DashboardProps {
    token: string;
    conductorData: ConductorTokenResponse | null;
    onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ token, conductorData, onLogout }) => {
    const { t } = useLanguage();
    const [stats, setStats] = useState<ConductorStats | null>(null);
    const [loading, setLoading] = useState(true);

    const conductorName = (conductorData?.first_name || "") + " " + (conductorData?.last_name || "")
    const conductorIdDisplay = conductorData?.mobile_no || ''

    const fetchDashboardStats = async () => {
        setLoading(true);
        try {
            const data = await getConductorStats(token);
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch stats', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardStats();
    }, [token]);

    return (
        <div className="dashboard-page">
            <Header
                conductorName={conductorName}
                conductorId={conductorIdDisplay}
                onLogout={onLogout}
            />

            <main className="dashboard-content">

                {/* Today Section */}
                <section className="dashboard-section animate-fade-in delay-100">
                    <div className="section-header">
                        <div className="section-indicator"></div>
                        <h3 className="section-title">{t('stats.today')}</h3>
                    </div>

                    <div className="stats-grid">
                        <StatCard
                            title={t('stats.tickets')}
                            value={loading ? '-' : Math.max(0, stats?.yesterdayTickets ?? 0)}
                            icon={FileText}
                            iconColor="#FFFFFF"
                            iconBgColor="#FF5252"
                        />
                        <StatCard
                            title={t('stats.revenue')}
                            value={`₹${loading ? '0' : Math.max(0, stats?.yesterdayRevenue ?? 0)}`}
                            icon={DollarSign}
                            iconColor="#FFFFFF"
                            iconBgColor="#2ECC71"
                        />
                    </div>
                </section>

                {/* Month Section */}
                <section className="dashboard-section animate-fade-in delay-200">
                    <div className="section-header">
                        <div className="section-indicator"></div>
                        <h3 className="section-title">{t('stats.month')}</h3>
                    </div>

                    <div className="stats-grid">
                        <StatCard
                            title={t('stats.tickets')}
                            value={loading ? '-' : Math.max(0, stats?.mtdTickets ?? 0)}
                            icon={BarChart3}
                            iconColor="#FFFFFF"
                            iconBgColor="#448AFF"
                        />
                        <StatCard
                            title={t('stats.revenue')}
                            value={`₹${loading ? '0' : Math.max(0, stats?.mtdRevenue ?? 0)}`}
                            icon={TrendingUp}
                            iconColor="#FFFFFF"
                            iconBgColor="#00C853"
                        />
                    </div>
                </section>

                {/* Other Stats */}
                <section className="stats-grid animate-fade-in delay-300">
                    <div className="stat-card active-card">
                        <div>
                            <span className="stat-title">{t('stats.active')}</span>
                            <div className="stat-value mt-2 is-large">
                                {loading ? '-' : Math.max(0, stats?.activeCount ?? 0)}
                            </div>
                            <span className="stat-sub">
                                {stats?.busNo
                                    ? `${t('stats.bus')} - ${stats.busNo}`
                                    : t('stats.bus_na')}
                            </span>
                        </div>
                        <div className="stat-icon-wrapper active-icon">
                            <Users size={24} />
                        </div>
                    </div>

                    <div className="stat-card new-users-card">
                        <div>
                            <span className="stat-title">{t('stats.new_users')}</span>
                            <div className="new-users-grid">
                                <div>
                                    <span className="stat-sub block">{t('stats.today')}</span>
                                    <span className="stat-value">{loading ? '-' : (Math.max(0, stats?.newUsersToday ?? 0))}</span>
                                </div>
                                <div className="new-users-divider">
                                    <span className="stat-sub block">{t('stats.month')}</span>
                                    <span className="stat-value">{loading ? '-' : (Math.max(0, stats?.newUsersMtd ?? 0))}</span>
                                </div>
                            </div>
                        </div>
                        <div className="stat-icon-wrapper new-users-icon">
                            <Users size={24} />
                            <span className="plus-badge">+</span>
                        </div>
                    </div>
                </section>

            </main>

            <div className="refresh-container">
                <button
                    onClick={fetchDashboardStats}
                    disabled={loading}
                    className={`refresh-btn ${loading ? 'loading' : ''}`}
                >
                    <RefreshCw size={20} className={loading ? 'spin' : ''} />
                    {t('dashboard.refresh')}
                </button>
            </div>

        </div>
    );
};
