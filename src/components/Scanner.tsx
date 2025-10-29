import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Scan, AlertTriangle, Shield, DollarSign, Clock } from 'lucide-react';
import RiskBadge from './RiskBadge';

interface ScanResult {
  riskScore: number;
  warnings: string[];
  recommendations: string[];
  estimatedGas: string;
  recipient: string;
  value: string;
}

const Scanner: React.FC = () => {
  const [transactionData, setTransactionData] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const { createSession } = usePaymentContext();

  const mockScan = async (): Promise<ScanResult> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const riskScore = Math.floor(Math.random() * 100);
    const isHighRisk = riskScore > 70;
    const isMediumRisk = riskScore > 40 && riskScore <= 70;
    
    return {
      riskScore,
      warnings: isHighRisk ? [
        'Recipient address flagged in scam database',
        'Unlimited token approval requested',
        'Contract not verified on Etherscan'
      ] : isMediumRisk ? [
        'New contract (created < 30 days ago)',
        'High gas price detected'
      ] : [],
      recommendations: isHighRisk ? [
        'Do not proceed with this transaction',
        'Verify recipient address manually',
        'Consider using a different dApp'
      ] : isMediumRisk ? [
        'Double-check recipient address',
        'Consider lowering gas price'
      ] : [
        'Transaction appears safe to proceed'
      ],
      estimatedGas: '0.0023 ETH',
      recipient: '0x742d35Cc06B8A7332a3Cd7c1e8F0Ef5c123456789',
      value: '100 USDC'
    };
  };

  const handleScan = async () => {
    if (!transactionData.trim()) return;
    
    setIsScanning(true);
    try {
      // Trigger micropayment for scan
      await createSession();
      
      // Perform scan
      const result = await mockScan();
      setScanResult(result);
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const getRiskLevel = (score: number): 'low' | 'medium' | 'high' | 'critical' => {
    if (score <= 30) return 'low';
    if (score <= 50) return 'medium';
    if (score <= 80) return 'high';
    return 'critical';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Transaction Scanner</h1>
        <p className="text-text-muted">Analyze transactions before you sign to prevent scams and mistakes</p>
      </div>

      {/* Input Section */}
      <div className="shield-card rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Scan className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text">Quick Scan</h2>
            <p className="text-text-muted text-sm">Paste transaction data or connect wallet to auto-detect</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Transaction Data
            </label>
            <textarea
              value={transactionData}
              onChange={(e) => setTransactionData(e.target.value)}
              placeholder="Paste transaction hash, recipient address, or transaction data..."
              className="w-full h-32 bg-surface border border-border rounded-lg px-3 py-2 text-text placeholder-text-muted focus:border-primary focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <DollarSign className="w-4 h-4" />
              <span>$0.10 per detailed scan</span>
            </div>
            <button
              onClick={handleScan}
              disabled={!transactionData.trim() || isScanning}
              className="bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              {isScanning ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  <span>Scan Transaction</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Scan Results */}
      {scanResult && (
        <div className="space-y-4">
          {/* Risk Score */}
          <div className={`shield-card rounded-xl p-6 ${
            scanResult.riskScore > 70 ? 'shield-card-danger' : 
            scanResult.riskScore <= 30 ? 'shield-card-success' : ''
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-text mb-1">Scan Results</h3>
                <p className="text-text-muted">Risk assessment complete</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-text mb-2">{scanResult.riskScore}</div>
                <RiskBadge risk={getRiskLevel(scanResult.riskScore)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-text-muted">Recipient</span>
                <p className="text-text font-mono truncate">{scanResult.recipient}</p>
              </div>
              <div>
                <span className="text-text-muted">Value</span>
                <p className="text-text font-medium">{scanResult.value}</p>
              </div>
              <div>
                <span className="text-text-muted">Est. Gas</span>
                <p className="text-text font-medium">{scanResult.estimatedGas}</p>
              </div>
            </div>
          </div>

          {/* Warnings */}
          {scanResult.warnings.length > 0 && (
            <div className="shield-card-danger rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-danger" />
                <h3 className="text-lg font-semibold text-text">Warnings Detected</h3>
              </div>
              <ul className="space-y-2">
                {scanResult.warnings.map((warning, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-danger rounded-full mt-2 flex-shrink-0" />
                    <span className="text-text">{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recommendations */}
          <div className="shield-card rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold text-text">Recommendations</h3>
            </div>
            <ul className="space-y-2">
              {scanResult.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-text">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {scanResult.riskScore > 70 ? (
              <>
                <button className="flex-1 bg-danger hover:bg-red-600 text-white py-3 px-6 rounded-lg font-medium transition-colors">
                  Block Transaction
                </button>
                <button className="flex-1 bg-surface hover:bg-surface-hover text-text py-3 px-6 rounded-lg font-medium transition-colors border border-border">
                  Investigate Further
                </button>
              </>
            ) : (
              <>
                <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 px-6 rounded-lg font-medium transition-colors">
                  Proceed Safely
                </button>
                <button className="flex-1 bg-surface hover:bg-surface-hover text-text py-3 px-6 rounded-lg font-medium transition-colors border border-border">
                  Save Report
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="shield-card rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <h4 className="font-semibold text-text mb-2">Scam Detection</h4>
          <p className="text-sm text-text-muted">Cross-reference with known scam databases</p>
        </div>
        
        <div className="shield-card rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6 text-warning" />
          </div>
          <h4 className="font-semibold text-text mb-2">Risk Analysis</h4>
          <p className="text-sm text-text-muted">AI-powered risk scoring and warnings</p>
        </div>
        
        <div className="shield-card rounded-lg p-4 text-center">
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-accent" />
          </div>
          <h4 className="font-semibold text-text mb-2">Real-time</h4>
          <p className="text-sm text-text-muted">Instant analysis in under 2 seconds</p>
        </div>
      </div>
    </div>
  );
};

export default Scanner;