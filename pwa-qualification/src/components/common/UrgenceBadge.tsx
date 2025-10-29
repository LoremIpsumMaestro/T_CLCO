import React from 'react';
import type { UrgenceLevel } from '../../types/qualification';
import { AlertCircle } from 'lucide-react';

interface UrgenceBadgeProps {
  level: UrgenceLevel;
  size?: 'small' | 'medium' | 'large';
}

export const UrgenceBadge: React.FC<UrgenceBadgeProps> = ({
  level,
  size = 'medium',
}) => {
  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-4 py-2 text-sm',
    large: 'px-6 py-3 text-lg',
  };

  const colorClasses = {
    HAUTE: 'badge-haute',
    MOYENNE: 'badge-moyenne',
    BASSE: 'badge-basse',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 ${colorClasses[level]} ${sizeClasses[size]}`}
    >
      <AlertCircle size={size === 'small' ? 14 : size === 'medium' ? 16 : 20} />
      <span>Urgence {level}</span>
    </div>
  );
};
