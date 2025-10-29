import React, { useState } from 'react';
import { Lock, AlertTriangle, Trash2, RefreshCw, Clock, DollarSign } from 'lucide-react';
import RiskBadge from './RiskBadge';

interface TokenApproval {
  id: string;
  token: {
    symbol: string;
    name: string;
    address: string;
    logoUrl?: string;
  };
  spender: {
    name: string;
    address: string;
    isVerified: boolean;
  };
  amount: string;
  isUnlimited: boolean;
  approvedAt: Date;
  lastUsed?: Date;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

const Permissions: React.FC = () => {
  const [approvals, setApprovals] = useState<TokenApproval[]>([
    {
      id: '1',
      token: {
        symbol: 'USDC',
        name: 'USD Coin',
        address: '0xA0b86a33E6441C1eEeaE06AE5D48A85ADe073DAb'
      },
      spender: {
        name: 'Uniswap V3',
        address: '0xE592427A0AEce92De3Edee1F18E0157C05861564',
        isVerified: true
      },
      amount: '1000',
      isUnlimited: false,
      approvedAt: new Date('2024-01-15'),
      lastUsed: new Date('2024-01-16'),
      riskLevel: 'low'
    },
    {
      id: '2',
      token: {
        symbol: 'WETH',
        name: 'Wrapped Ether',
        address: '0x4200000000000000000000000000000000000006'
      },
      spender: {
        name: 'Unknown Contract',
        address: '0x1234567890123456789012345678901234567890',
        isVerified: false
      },
      amount: 'Unlimited',
      isUnlimited: true,
      approvedAt: new Date('2024-01-10'),
      riskLevel: 'critical'
    },
    {
      id: '3',
      token: {
        symbol: 'DAI',
        name: 'Dai Stablecoin',
        address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb'
      },
      spender: {
        name: 'Aave V3',
        address: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
        isVerified: true
      },
      amount: '5000',
      isUnlimited: false,
      approvedAt: new Date('2023-12-20'),
      lastUsed: new Date('2024-01-01'),
      riskLevel: 'medium'
    }
  ]);

  const [selectedApprovals, setSelectedApprovals] = useState<string[]>([]);
  const [isRevoking, setIsRevoking] = useState(false);
  const [filter, setFilter] = useState<'all' | 'high-risk' | 'unlimited'>('all');

  const handleSelectApproval = (id: string) => {
    setSelectedApprovals(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const filteredApprovals = getFilteredApprovals();
    const allSelected = filteredApprovals.every(approval => selectedApprovals.includes(approval.id));
    
    if (allSelected) {
      setSelectedApprovals([]);
    } else {
      setSelectedApprovals(filteredApprovals.map(approval => approval.id));
    }
  };

  const handleRevokeSelected = async () => {
    if (selectedApprovals.length === 0) return;
    
    setIsRevoking(true);
    // Simulate revoke transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setApprovals(prev => prev.filter(approval => !selectedApprovals.includes(approval.id)));
    setSelectedApprovals([]);
    setIsRevoking(false);
  };

  const getFilteredApprovals = () => {
    switch (filter) {
      case 'high-risk':
        return approvals.filter(approval => ['high', 'critical'].includes(approval.riskLevel));
      case 'unlimited':
        return approvals.filter(approval => approval.isUnlimited);
      default:
        return approvals;
    }
  };

  const filteredApprovals = getFilteredApprovals();
  const highRiskCount = approvals.filter(a => ['high', 'critical'].includes(a.riskLevel)).length;
  const unlimitedCount = approvals.filter(a => a.isUnlimited).length;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Permission Control Center</h1>
        <p className="text-text-muted">Monitor and revoke smart contract permissions to protect your assets</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Total Approvals</p>
              <p className="text-2xl font-bold text-text">{approvals.length}</p>
            </div>
            <Lock className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">High Risk</p>
              <p className="text-2xl font-bold text-danger">{highRiskCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-danger" />
          </div>
        </div>
        
        <div className="shield-card rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm">Unlimited</p>
              <p className="text-2xl font-bold text-warning">{unlimitedCount}</p>
            </div>
            <DollarSign className="w-8 h-8 text-warning" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="shield-card rounded-xl p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={filteredApprovals.length > 0 && filteredApprovals.every(approval => selectedApprovals.includes(approval.id))}
                onChange={handleSelectAll}
                className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              <span className="text-sm text-text">
                Select All ({selectedApprovals.length} selected)
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-muted">Filter:</span>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="bg-surface border border-border rounded-lg px-3 py-1 text-text text-sm focus:border-primary focus:outline-none"
              >
                <option value="all">All ({approvals.length})</option>
                <option value="high-risk">High Risk ({highRiskCount})</option>
                <option value="unlimited">Unlimited ({unlimitedCount})</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={handleRevokeSelected}
            disabled={selectedApprovals.length === 0 || isRevoking}
            className="bg-danger hover:bg-red-600 disabled:bg-surface disabled:text-text-muted text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            {isRevoking ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Revoking...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Revoke Selected</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Approvals List */}
      <div className="space-y-3">
        {filteredApprovals.length === 0 ? (
          <div className="shield-card rounded-xl p-8 text-center">
            <Lock className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No approvals found</p>
            <p className="text-sm text-text-muted">Your wallet permissions are clean!</p>
          </div>
        ) : (
          filteredApprovals.map((approval) => (
            <div
              key={approval.id}
              className={`shield-card rounded-xl p-4 transition-all ${
                selectedApprovals.includes(approval.id) ? 'ring-2 ring-primary' : ''
              } ${
                approval.riskLevel === 'critical' ? 'shield-card-danger' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <input
                  type="checkbox"
                  checked={selectedApprovals.includes(approval.id)}
                  onChange={() => handleSelectApproval(approval.id)}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary mt-1"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">
                          {approval.token.symbol.slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-text">{approval.token.symbol}</h3>
                          <RiskBadge risk={approval.riskLevel} />
                        </div>
                        <p className="text-sm text-text-muted">{approval.token.name}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold text-text">
                        {approval.isUnlimited ? 'Unlimited' : approval.amount}
                      </p>
                      <p className="text-sm text-text-muted">Approved Amount</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-text-muted mb-1">Spender</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-text font-medium truncate">{approval.spender.name}</p>
                        {approval.spender.isVerified && (
                          <div className="w-4 h-4 bg-success/20 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-success" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-text-muted font-mono text-xs truncate">{approval.spender.address}</p>
                    </div>
                    
                    <div>
                      <p className="text-text-muted mb-1">Approved</p>
                      <p className="text-text">{approval.approvedAt.toLocaleDateString()}</p>
                    </div>
                    
                    <div>
                      <p className="text-text-muted mb-1">Last Used</p>
                      <p className="text-text">
                        {approval.lastUsed ? approval.lastUsed.toLocaleDateString() : 'Never'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Refresh Button */}
      <div className="text-center">
        <button className="bg-surface hover:bg-surface-hover text-text px-6 py-3 rounded-lg font-medium flex items-center space-x-2 mx-auto transition-colors border border-border">
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Permissions</span>
        </button>
      </div>
    </div>
  );
};

export default Permissions;