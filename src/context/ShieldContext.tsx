import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ShieldContextType {
  securityScore: number;
  alertCount: number;
  guardianCount: number;
  approvalCount: number;
  updateSecurityScore: (score: number) => void;
  updateAlertCount: (count: number) => void;
  updateGuardianCount: (count: number) => void;
  updateApprovalCount: (count: number) => void;
}

const ShieldContext = createContext<ShieldContextType | undefined>(undefined);

export const ShieldProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [securityScore, setSecurityScore] = useState(72);
  const [alertCount, setAlertCount] = useState(2);
  const [guardianCount, setGuardianCount] = useState(3);
  const [approvalCount, setApprovalCount] = useState(3);

  const updateSecurityScore = (score: number) => setSecurityScore(score);
  const updateAlertCount = (count: number) => setAlertCount(count);
  const updateGuardianCount = (count: number) => setGuardianCount(count);
  const updateApprovalCount = (count: number) => setApprovalCount(count);

  return (
    <ShieldContext.Provider value={{
      securityScore,
      alertCount,
      guardianCount,
      approvalCount,
      updateSecurityScore,
      updateAlertCount,
      updateGuardianCount,
      updateApprovalCount,
    }}>
      {children}
    </ShieldContext.Provider>
  );
};

export const useShield = () => {
  const context = useContext(ShieldContext);
  if (context === undefined) {
    throw new Error('useShield must be used within a ShieldProvider');
  }
  return context;
};