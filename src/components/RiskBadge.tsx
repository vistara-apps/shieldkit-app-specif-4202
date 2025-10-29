import React from 'react';
import { Shield, AlertTriangle, Skull } from 'lucide-react';

interface RiskBadgeProps {
  risk: 'low' | 'medium' | 'high' | 'critical';
  size?: 'sm' | 'md';
}

const RiskBadge: React.FC<RiskBadgeProps> = ({ risk, size = 'sm' }) => {
  const configs = {
    low: {
      label: 'Low Risk',
      icon: Shield,
      bgColor: 'bg-success/20',
      textColor: 'text-success',
      borderColor: 'border-success/30',
    },
    medium: {
      label: 'Medium Risk',
      icon: AlertTriangle,
      bgColor: 'bg-warning/20',
      textColor: 'text-warning',
      borderColor: 'border-warning/30',
    },
    high: {
      label: 'High Risk',
      icon: AlertTriangle,
      bgColor: 'bg-accent/20',
      textColor: 'text-accent',
      borderColor: 'border-accent/30',
    },
    critical: {
      label: 'Critical',
      icon: Skull,
      bgColor: 'bg-danger/20',
      textColor: 'text-danger',
      borderColor: 'border-danger/30',
    },
  };

  const config = configs[risk];
  const Icon = config.icon;
  
  const sizeClasses = size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2 py-1 text-xs';
  const iconSize = size === 'md' ? 'w-4 h-4' : 'w-3 h-3';

  return (
    <span className={`
      inline-flex items-center space-x-1 rounded-full border font-medium
      ${config.bgColor} ${config.textColor} ${config.borderColor} ${sizeClasses}
    `}>
      <Icon className={iconSize} />
      <span>{config.label}</span>
    </span>
  );
};

export default RiskBadge;