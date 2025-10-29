import React from 'react';
import { useShield } from '../context/ShieldContext';
import { Shield, AlertTriangle, Users, Lock, Scan, TrendingUp } from 'lucide-react';
import RiskBadge from './RiskBadge';

type View = 'dashboard' | 'scanner' | 'recovery' | 'permissions' | 'alerts';

interface DashboardProps {
  onNavigate: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { securityScore, alertCount, guardianCount, approvalCount } = useShield();

  const quickActions = [
    {
      id: 'scanner',
      title: 'Quick Scan',
      description: 'Analyze pending transaction',
      icon: Scan,
      color: 'primary',
      action: () => onNavigate('scanner'),
    },
    {
      id: 'alerts',
      title: 'View Alerts',
      description: `${alertCount} active warnings`,
      icon: AlertTriangle,
      color: alertCount > 0 ? 'danger' : 'text-muted',
      action: () => onNavigate('alerts'),
    },
    {
      id: 'permissions',
      title: 'Permissions',
      description: `${approvalCount} active approvals`,
      icon: Lock,
      color: 'warning',
      action: () => onNavigate('permissions'),
    },
    {
      id: 'recovery',
      title: 'Recovery Setup',
      description: `${guardianCount}/5 guardians`,
      icon: Users,
      color: guardianCount < 3 ? 'warning' : 'success',
      action: () => onNavigate('recovery'),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Security Score */}
      <div className="shield-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-text mb-2">Security Score</h2>
            <p className="text-text-muted">Your overall wallet protection level</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-primary mb-1">{securityScore}</div>
            <RiskBadge 
              risk={securityScore >= 80 ? 'low' : securityScore >= 60 ? 'medium' : 'high'} 
            />
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-text-muted">Guardian Recovery</span>
            <span className="text-text">{guardianCount >= 3 ? 'Complete' : 'Needs Setup'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-muted">Permission Audit</span>
            <span className="text-text">{approvalCount === 0 ? 'Clean' : `${approvalCount} to review`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-muted">Alert System</span>
            <span className="text-success">Active</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.action}
                className="shield-card rounded-xl p-4 text-left hover:bg-surface-hover transition-colors group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    action.color === 'primary' ? 'bg-primary/20 text-primary' :
                    action.color === 'danger' ? 'bg-danger/20 text-danger' :
                    action.color === 'warning' ? 'bg-warning/20 text-warning' :
                    action.color === 'success' ? 'bg-success/20 text-success' :
                    'bg-surface text-text-muted'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <svg className="w-4 h-4 text-text-muted group-hover:text-text transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-text mb-1">{action.title}</h4>
                  <p className="text-sm text-text-muted">{action.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="shield-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Recent Activity</h3>
          <button className="text-primary hover:text-primary-hover text-sm font-medium">
            View All
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg border border-success/20">
            <div className="w-8 h-8 bg-success/20 rounded-full flex items-center justify-center">
              <Shield className="w-4 h-4 text-success" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Transaction blocked</p>
              <p className="text-xs text-text-muted">Prevented interaction with flagged contract</p>
            </div>
            <span className="text-xs text-text-muted">2m ago</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
            <div className="w-8 h-8 bg-warning/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-warning" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">High-risk approval detected</p>
              <p className="text-xs text-text-muted">USDC unlimited approval to 0x1234...</p>
            </div>
            <span className="text-xs text-text-muted">1h ago</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Guardian added</p>
              <p className="text-xs text-text-muted">@alice joined your recovery network</p>
            </div>
            <span className="text-xs text-text-muted">1d ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;