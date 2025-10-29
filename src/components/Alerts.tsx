import React, { useState } from 'react';
import { Bell, AlertTriangle, Shield, DollarSign, Clock, Check, X } from 'lucide-react';
import RiskBadge from './RiskBadge';

interface Alert {
  id: string;
  type: 'approval' | 'transfer' | 'exploit' | 'recovery';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: Date;
  isRead: boolean;
  txHash?: string;
  actionTaken?: string;
}

const Alerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'exploit',
      severity: 'critical',
      title: 'SCAM ALERT: Flagged Contract Interaction',
      description: 'Your wallet interacted with a contract flagged in our scam database. Immediate action recommended.',
      timestamp: new Date('2024-01-17T14:30:00'),
      isRead: false,
      txHash: '0x1234567890abcdef...',
    },
    {
      id: '2',
      type: 'transfer',
      severity: 'high',
      title: 'Large Transfer Detected',
      description: '$2,500 USDC transferred to unknown address. Verify this transaction is legitimate.',
      timestamp: new Date('2024-01-17T10:15:00'),
      isRead: false,
      txHash: '0xabcdef1234567890...',
    },
    {
      id: '3',
      type: 'approval',
      severity: 'medium',
      title: 'High-Risk Approval Detected',
      description: 'Unlimited WETH approval granted to unverified contract.',
      timestamp: new Date('2024-01-16T16:45:00'),
      isRead: true,
      actionTaken: 'Approval revoked',
    },
    {
      id: '4',
      type: 'recovery',
      severity: 'medium',
      title: 'Guardian Recovery Request',
      description: '@alice.eth has requested to help recover your wallet. Verify this is legitimate.',
      timestamp: new Date('2024-01-15T09:20:00'),
      isRead: true,
    },
    {
      id: '5',
      type: 'transfer',
      severity: 'low',
      title: 'Transaction Blocked',
      description: 'Prevented interaction with suspicious contract based on your security settings.',
      timestamp: new Date('2024-01-14T13:10:00'),
      isRead: true,
      actionTaken: 'Transaction blocked',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'critical'>('all');

  const handleMarkAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === id ? { ...alert, isRead: true } : alert
    ));
  };

  const handleMarkAllAsRead = () => {
    setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })));
  };

  const handleDismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const getFilteredAlerts = () => {
    switch (filter) {
      case 'unread':
        return alerts.filter(alert => !alert.isRead);
      case 'critical':
        return alerts.filter(alert => alert.severity === 'critical');
      default:
        return alerts;
    }
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'exploit':
        return AlertTriangle;
      case 'transfer':
        return DollarSign;
      case 'approval':
        return Shield;
      case 'recovery':
        return Clock;
    }
  };

  const getAlertColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'danger';
      case 'high':
        return 'warning';
      case 'medium':
        return 'accent';
      case 'low':
        return 'primary';
    }
  };

  const filteredAlerts = getFilteredAlerts();
  const unreadCount = alerts.filter(a => !a.isRead).length;
  const criticalCount = alerts.filter(a => a.severity === 'critical').length;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Security Alerts</h1>
        <p className="text-text-muted">Monitor and respond to wallet security events in real-time</p>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Total Alerts</p>
              <p className="text-2xl font-bold text-text">{alerts.length}</p>
            </div>
            <Bell className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Unread</p>
              <p className="text-2xl font-bold text-warning">{unreadCount}</p>
            </div>
            <div className="w-8 h-8 bg-warning/20 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-warning" />
            </div>
          </div>
        </div>
        
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Critical</p>
              <p className="text-2xl font-bold text-danger">{criticalCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-danger" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="shield-card rounded-xl p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-muted">Filter:</span>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="bg-surface border border-border rounded-lg px-3 py-1 text-text text-sm focus:border-primary focus:outline-none"
              >
                <option value="all">All ({alerts.length})</option>
                <option value="unread">Unread ({unreadCount})</option>
                <option value="critical">Critical ({criticalCount})</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className="bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <Check className="w-4 h-4" />
            <span>Mark All Read</span>
          </button>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="shield-card rounded-xl p-8 text-center">
            <Bell className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No alerts to show</p>
            <p className="text-sm text-text-muted">Your wallet is secure and monitored</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const Icon = getAlertIcon(alert.type);
            const colorClass = getAlertColor(alert.severity);
            
            return (
              <div
                key={alert.id}
                className={`shield-card rounded-xl p-4 transition-all ${
                  !alert.isRead ? 'ring-1 ring-primary/30' : ''
                } ${
                  alert.severity === 'critical' ? 'shield-card-danger' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    colorClass === 'danger' ? 'bg-danger/20 text-danger' :
                    colorClass === 'warning' ? 'bg-warning/20 text-warning' :
                    colorClass === 'accent' ? 'bg-accent/20 text-accent' :
                    'bg-primary/20 text-primary'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-text">{alert.title}</h3>
                        {!alert.isRead && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                        <RiskBadge risk={alert.severity === 'critical' ? 'critical' : alert.severity === 'high' ? 'high' : alert.severity === 'medium' ? 'medium' : 'low'} />
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {!alert.isRead && (
                          <button
                            onClick={() => handleMarkAsRead(alert.id)}
                            className="text-primary hover:text-primary-hover p-1"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDismissAlert(alert.id)}
                          className="text-text-muted hover:text-danger p-1"
                          title="Dismiss alert"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-text-muted text-sm mb-3">{alert.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <div className="flex items-center space-x-4">
                        <span>{alert.timestamp.toLocaleString()}</span>
                        {alert.txHash && (
                          <span className="font-mono">Tx: {alert.txHash.slice(0, 10)}...</span>
                        )}
                      </div>
                      {alert.actionTaken && (
                        <span className="bg-success/20 text-success px-2 py-1 rounded text-xs">
                          {alert.actionTaken}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Alert Settings */}
      <div className="shield-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Alert Settings</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text">Large Transfers</p>
              <p className="text-sm text-text-muted">Alert when transfers exceed $500</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-border rounded focus:ring-primary" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text">High-Risk Approvals</p>
              <p className="text-sm text-text-muted">Alert for unlimited or suspicious approvals</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-border rounded focus:ring-primary" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text">Scam Detection</p>
              <p className="text-sm text-text-muted">Alert for interactions with flagged contracts</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-border rounded focus:ring-primary" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text">Recovery Requests</p>
              <p className="text-sm text-text-muted">Alert when guardians initiate recovery</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-border rounded focus:ring-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;