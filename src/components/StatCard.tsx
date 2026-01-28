import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    subValue?: string;
    iconColor?: string;
    iconBgColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    icon: Icon,
    subValue,
    iconColor = '#FFFFFF',
    iconBgColor = 'var(--primary)'
}) => {
    return (
        <div className="stat-card">
            <div className="stat-content">
                <span className="stat-title">{title}</span>
                <span className="stat-value">{value}</span>
                {subValue && (
                    <span className="stat-sub">{subValue}</span>
                )}
            </div>
            <div
                className="stat-icon-wrapper"
                style={{ backgroundColor: iconBgColor, color: iconColor }}
            >
                <Icon size={24} />
            </div>
        </div>
    );
};
