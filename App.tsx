import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { SuperAppShell } from './components/SuperAppShell';
import { Dashboard } from './components/Dashboard';
import { Armory } from './components/Armory';
import { Marketplace } from './components/Marketplace';
import { SocialHub } from './components/SocialHub';
import { AIAssistant } from './components/AIAssistant';

const App: React.FC = () => {
  return (
    <HashRouter>
      <SuperAppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/armory" element={<Armory />} />
          <Route path="/market" element={<Marketplace />} />
          <Route path="/social" element={<SocialHub />} />
          <Route path="/ai" element={<AIAssistant />} />
        </Routes>
      </SuperAppShell>
    </HashRouter>
  );
};

export default App;