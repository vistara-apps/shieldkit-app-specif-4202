import React, { useState } from 'react';
import { useShield } from '../context/ShieldContext';
import { Users, Plus, Shield, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Guardian {
  id: string;
  username: string;
  fid: number;
  status: 'pending' | 'active' | 'revoked';
  addedAt: Date;
}

const Recovery: React.FC = () => {
  const { guardianCount } = useShield();
  const [guardians, setGuardians] = useState<Guardian[]>([
    {
      id: '1',
      username: 'alice.eth',
      fid: 12345,
      status: 'active',
      addedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      username: 'bob.base',
      fid: 67890,
      status: 'active',
      addedAt: new Date('2024-01-16')
    },
    {
      id: '3',
      username: 'charlie.fc',
      fid: 11111,
      status: 'pending',
      addedAt: new Date('2024-01-17')
    }
  ]);
  
  const [threshold, setThreshold] = useState(2);
  const [showAddGuardian, setShowAddGuardian] = useState(false);
  const [newGuardianUsername, setNewGuardianUsername] = useState('');

  const activeGuardians = guardians.filter(g => g.status === 'active');
  const pendingGuardians = guardians.filter(g => g.status === 'pending');

  const handleAddGuardian = () => {
    if (!newGuardianUsername.trim()) return;
    
    const newGuardian: Guardian = {
      id: Date.now().toString(),
      username: newGuardianUsername,
      fid: Math.floor(Math.random() * 100000),
      status: 'pending',
      addedAt: new Date()
    };
    
    setGuardians([...guardians, newGuardian]);
    setNewGuardianUsername('');
    setShowAddGuardian(false);
  };

  const handleRemoveGuardian = (id: string) => {
    setGuardians(guardians.map(g => 
      g.id === id ? { ...g, status: 'revoked' as const } : g
    ));
  };

  const getStatusIcon = (status: Guardian['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-warning" />;
      case 'revoked':
        return <XCircle className="w-4 h-4 text-danger" />;
    }
  };

  const isRecoverySetupComplete = activeGuardians.length >= 3 && threshold >= 2;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Guardian Recovery</h1>
        <p className="text-text-muted">Set up social recovery for your seed phrase with trusted Farcaster friends</p>
      </div>

      {/* Setup Status */}
      <div className={`shield-card rounded-xl p-6 ${
        isRecoverySetupComplete ? 'shield-card-success' : ''
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              isRecoverySetupComplete ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
            }`}>
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text">Recovery Status</h2>
              <p className="text-text-muted">
                {isRecoverySetupComplete ? 'Your wallet recovery is fully configured' : 'Complete setup to secure your wallet'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-text">{activeGuardians.length}/5</div>
            <div className="text-sm text-text-muted">Guardians</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-surface/50 rounded-lg p-3">
            <div className="text-text-muted mb-1">Active Guardians</div>
            <div className="text-lg font-semibold text-text">{activeGuardians.length}</div>
          </div>
          <div className="bg-surface/50 rounded-lg p-3">
            <div className="text-text-muted mb-1">Recovery Threshold</div>
            <div className="text-lg font-semibold text-text">{threshold} of {activeGuardians.length}</div>
          </div>
          <div className="bg-surface/50 rounded-lg p-3">
            <div className="text-text-muted mb-1">Security Level</div>
            <div className={`text-lg font-semibold ${
              isRecoverySetupComplete ? 'text-success' : 'text-warning'
            }`}>
              {isRecoverySetupComplete ? 'High' : 'Medium'}
            </div>
          </div>
        </div>
      </div>

      {/* Threshold Settings */}
      <div className="shield-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Recovery Threshold</h3>
        <p className="text-text-muted text-sm mb-4">
          Choose how many guardians must approve before your wallet can be recovered
        </p>
        
        <div className="flex items-center space-x-4">
          <span className="text-text-muted">Require</span>
          <select
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-text focus:border-primary focus:outline-none"
          >
            {Array.from({ length: Math.max(1, activeGuardians.length) }, (_, i) => i + 1).map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
          <span className="text-text-muted">of {activeGuardians.length} guardians to approve recovery</span>
        </div>
      </div>

      {/* Guardians List */}
      <div className="shield-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Your Guardians</h3>
          <button
            onClick={() => setShowAddGuardian(true)}
            className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Guardian</span>
          </button>
        </div>

        {guardians.length === 0 ? (
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No guardians added yet</p>
            <p className="text-sm text-text-muted">Add trusted friends to secure your wallet recovery</p>
          </div>
        ) : (
          <div className="space-y-3">
            {guardians.filter(g => g.status !== 'revoked').map((guardian) => (
              <div key={guardian.id} className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-text">@{guardian.username}</span>
                      {getStatusIcon(guardian.status)}
                    </div>
                    <div className="text-sm text-text-muted">
                      FID: {guardian.fid} • Added {guardian.addedAt.toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {guardian.status === 'pending' && (
                    <span className="text-xs bg-warning/20 text-warning px-2 py-1 rounded">
                      Pending
                    </span>
                  )}
                  <button
                    onClick={() => handleRemoveGuardian(guardian.id)}
                    className="text-danger hover:text-red-400 p-1"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Guardian Modal */}
      {showAddGuardian && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="shield-card rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text mb-4">Add Guardian</h3>
            <p className="text-text-muted text-sm mb-4">
              Enter the Farcaster username of a trusted friend
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Farcaster Username
                </label>
                <input
                  type="text"
                  value={newGuardianUsername}
                  onChange={(e) => setNewGuardianUsername(e.target.value)}
                  placeholder="username.eth"
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text placeholder-text-muted focus:border-primary focus:outline-none"
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleAddGuardian}
                  disabled={!newGuardianUsername.trim()}
                  className="flex-1 bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Add Guardian
                </button>
                <button
                  onClick={() => {
                    setShowAddGuardian(false);
                    setNewGuardianUsername('');
                  }}
                  className="flex-1 bg-surface hover:bg-surface-hover text-text py-2 px-4 rounded-lg font-medium transition-colors border border-border"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* How It Works */}
      <div className="shield-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-text mb-4">How Guardian Recovery Works</h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">1</span>
            </div>
            <div>
              <p className="font-medium text-text">Split & Encrypt</p>
              <p className="text-sm text-text-muted">Your seed phrase is split into encrypted pieces using Shamir Secret Sharing</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">2</span>
            </div>
            <div>
              <p className="font-medium text-text">Distribute Securely</p>
              <p className="text-sm text-text-muted">Each guardian receives one encrypted piece via Farcaster DM</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">3</span>
            </div>
            <div>
              <p className="font-medium text-text">Recover When Needed</p>
              <p className="text-sm text-text-muted">If you lose access, guardians can help reconstruct your seed phrase</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">4</span>
            </div>
            <div>
              <p className="font-medium text-text">Time-Locked Safety</p>
              <p className="text-sm text-text-muted">Optional waiting period prevents immediate compromise</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recovery;