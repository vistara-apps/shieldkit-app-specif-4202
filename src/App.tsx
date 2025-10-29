import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import Recovery from './components/Recovery';
import Permissions from './components/Permissions';
import Alerts from './components/Alerts';
import { ShieldProvider } from './context/ShieldContext';

type View = 'dashboard' | 'scanner' | 'recovery' | 'permissions' | 'alerts';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const { isConnected } = useAccount();

  const renderView = () => {
    switch (currentView) {
      case 'scanner':
        return <Scanner />;
      case 'recovery':
        return <Recovery />;
      case 'permissions':
        return <Permissions />;
      case 'alerts':
        return <Alerts />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg cyber-grid flex items-center justify-center p-4">
        <div className="text-center space-y-8 max-w-md mx-auto">
          <div className="space-y-4">
            <div className="w-24 h-24 mx-auto bg-primary/20 rounded-full flex items-center justify-center shadow-glow">
              <svg className="w-12 h-12 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-text">ShieldKit</h1>
            <p className="text-text-muted text-lg">Your crypto safety copilot—protect, monitor, and recover with confidence</p>
          </div>
          
          <div className="shield-card rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-text">Connect Your Wallet</h2>
            <p className="text-text-muted">Connect your wallet to start protecting your crypto assets</p>
            <ConnectButton />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="shield-card rounded-lg p-4">
              <div className="text-success font-medium mb-2">🛡️ Transaction Safety</div>
              <div className="text-text-muted">Scan before you sign</div>
            </div>
            <div className="shield-card rounded-lg p-4">
              <div className="text-accent font-medium mb-2">👥 Guardian Recovery</div>
              <div className="text-text-muted">Social seed phrase backup</div>
            </div>
            <div className="shield-card rounded-lg p-4">
              <div className="text-warning font-medium mb-2">⚡ Real-time Alerts</div>
              <div className="text-text-muted">Monitor wallet activity</div>
            </div>
            <div className="shield-card rounded-lg p-4">
              <div className="text-primary font-medium mb-2">🔐 Permission Control</div>
              <div className="text-text-muted">Audit & revoke approvals</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ShieldProvider>
      <div className="min-h-screen bg-bg">
        <Header currentView={currentView} onNavigate={setCurrentView} />
        <main className="pb-20">
          {renderView()}
        </main>
      </div>
    </ShieldProvider>
  );
}

export default App;