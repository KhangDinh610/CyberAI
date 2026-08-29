import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { NavigationTabs } from './components/layout/NavigationTabs';
import { ChatContainer } from './components/chat/ChatContainer';
import { MultimodalScanner } from './components/scanner/MultimodalScanner';
import { EmergencyPlaybook } from './components/emergency/EmergencyPlaybook';
import { ThreatQuestGame } from './components/simulation/ThreatQuestGame';
import { CISODashboard } from './components/dashboard/CISODashboard';
import { ForensicScanResult } from './types/scan';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [emergencySubTab, setEmergencySubTab] = useState<'checklist' | 'directory' | 'report'>('checklist');
  const [transferredScanData, setTransferredScanData] = useState<ForensicScanResult | null>(null);

  // Navigate to Emergency tab with specific sub-tab and optional data
  const handleOpenEmergency = (subTab: 'checklist' | 'directory' | 'report' = 'checklist', scanData?: ForensicScanResult) => {
    setEmergencySubTab(subTab);
    if (scanData) setTransferredScanData(scanData);
    setActiveTab('emergency');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTransferToReport = (scanData: ForensicScanResult) => {
    setTransferredScanData(scanData);
    setEmergencySubTab('report');
    setActiveTab('emergency');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-slate-100 flex flex-col cyber-grid relative selection:bg-blue-600/30 selection:text-blue-200">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenEmergency={() => handleOpenEmergency('checklist')}
      />

      {/* Main Tab Navigation Bar */}
      <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto pb-12">
        {activeTab === 'chat' && (
          <ChatContainer
            onNavigateToEmergency={() => handleOpenEmergency('checklist')}
            onNavigateToScanner={() => setActiveTab('scanner')}
          />
        )}

        {activeTab === 'scanner' && (
          <MultimodalScanner
            onTransferToEmergency={(data) => handleOpenEmergency('directory', data)}
            onTransferToReport={handleTransferToReport}
          />
        )}

        {activeTab === 'emergency' && (
          <EmergencyPlaybook
            initialSubTab={emergencySubTab}
            transferredScanData={transferredScanData}
          />
        )}

        {activeTab === 'simulation' && (
          <ThreatQuestGame />
        )}

        {activeTab === 'dashboard' && (
          <CISODashboard />
        )}
      </main>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
};

export default App;
