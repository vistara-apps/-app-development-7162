import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { SearchInterface } from './components/SearchInterface';
import { ScenarioCards } from './components/ScenarioCards';
import { AgentChat } from './components/AgentChat';
import { RightsDatabase } from './components/RightsDatabase';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleViewChange = (view, data = null) => {
    setCurrentView(view);
    if (view === 'chat' && data) {
      setSelectedScenario(data);
    }
    if (view === 'search' && data) {
      setSearchQuery(data);
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'chat':
        return (
          <AgentChat 
            scenario={selectedScenario}
            onBack={() => setCurrentView('home')}
          />
        );
      case 'search':
        return (
          <RightsDatabase 
            query={searchQuery}
            onBack={() => setCurrentView('home')}
          />
        );
      default:
        return (
          <>
            <SearchInterface onSearch={(query) => handleViewChange('search', query)} />
            <ScenarioCards onSelectScenario={(scenario) => handleViewChange('chat', scenario)} />
          </>
        );
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;