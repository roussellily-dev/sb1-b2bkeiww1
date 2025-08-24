import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DailySchedule from './components/DailySchedule';
import TeamPlanning from './components/TeamPlanning';
import PatientManagement from './components/PatientManagement';
import Transmissions from './components/Transmissions';
import Billing from './components/Billing';

function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'planning':
        return <DailySchedule />;
      case 'team':
        return <TeamPlanning />;
      case 'patients':
        return <PatientManagement />;
      case 'transmissions':
        return <Transmissions />;
      case 'billing':
        return <Billing />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <div className="flex-1 ml-64">
        <div className="p-6">
          {renderActiveModule()}
        </div>
      </div>
    </div>
  );
}

export default App;