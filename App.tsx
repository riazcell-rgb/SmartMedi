
import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PrescriptionBuilder from './components/PrescriptionBuilder';
import MedicineManagement from './components/MedicineManagement';
import Appointments from './components/Appointments';
import Chambers from './components/Chambers';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'prescription':
        return <PrescriptionBuilder onNavigate={handleTabChange} />;
      case 'manage-medicines':
        return <MedicineManagement onBack={() => handleTabChange('prescription')} />;
      case 'appointments':
        return <Appointments onNavigate={handleTabChange} />;
      case 'chambers':
        return <Chambers />;
      case 'patients':
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 py-6 lg:py-12">
            <div className="bg-dark-800 p-6 lg:p-12 rounded-2xl border border-dark-700 text-center w-full max-w-2xl">
              <h2 className="text-xl lg:text-2xl font-bold text-white mb-4">Patient History & Records</h2>
              <p className="mb-6 lg:mb-8 text-sm lg:text-base">Search through thousands of paperless patient records instantly.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <input className="bg-dark-900 border border-dark-600 rounded-lg p-3 text-white flex-1" placeholder="Patient Name or Phone..." />
                 <button className="bg-primary px-8 py-3 rounded-lg text-white font-bold hover:bg-emerald-600 transition-colors">Search</button>
              </div>
            </div>
          </div>
        );
      case 'telemedicine':
        return (
          <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden h-auto min-h-[500px] lg:h-[600px] flex flex-col">
            <div className="p-4 bg-dark-700 flex justify-between items-center border-b border-dark-600">
              <h2 className="text-base lg:text-lg font-bold text-primary flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                Live Consultation
              </h2>
              <button className="px-4 py-2 bg-dark-900 rounded-lg text-xs border border-dark-600 hover:bg-dark-600">End</button>
            </div>
            <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-y-auto lg:overflow-hidden">
              <div className="flex-1 bg-dark-900 rounded-xl relative overflow-hidden border border-dark-700 aspect-video lg:aspect-auto">
                 <img src="https://picsum.photos/800/600" alt="Patient Video" className="w-full h-full object-cover opacity-60" />
                 <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded text-xs text-white">Patient: Sumaiya Akter</div>
                 <div className="absolute bottom-4 right-4 w-32 h-24 lg:w-48 lg:h-32 bg-dark-800 border-2 border-primary rounded-lg overflow-hidden">
                    <img src="https://picsum.photos/200/150" alt="Doctor Video" className="w-full h-full object-cover" />
                 </div>
              </div>
              <div className="w-full lg:w-80 flex flex-col gap-4">
                 <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 flex-1">
                    <h3 className="text-gold font-bold mb-2 text-sm">Patient Details</h3>
                    <p className="text-xs text-gray-400">Symptoms: Severe Headache, Nausea</p>
                    <p className="text-xs text-gray-400 mt-2">History: Migraine (since 2021)</p>
                 </div>
                 <div className="bg-dark-900 rounded-xl p-4 border border-dark-700 h-40">
                    <h3 className="text-primary font-bold mb-2 text-sm">Quick Notes</h3>
                    <textarea className="w-full h-24 bg-dark-800 border border-dark-600 rounded p-2 text-xs text-white resize-none focus:border-gold outline-none" placeholder="Take notes..."></textarea>
                 </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-400 p-12">
            <p className="text-xl italic">Feature coming soon: {activeTab}</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 flex flex-col lg:flex-row">
      {/* Mobile Top Header */}
      <header className="lg:hidden h-16 bg-dark-800 border-b border-dark-700 flex items-center justify-between px-4 sticky top-0 z-[100] backdrop-blur-md bg-opacity-90">
        <h1 className="text-xl font-bold text-gold flex items-center gap-2">
          <span className="text-primary">Smart</span>Medi
        </h1>
        <button 
          onClick={toggleSidebar}
          className="p-2 bg-dark-700 rounded-lg text-gold hover:bg-dark-600 transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Responsive Sidebar */}
      <div className={`
        fixed inset-0 z-[110] lg:relative lg:z-0 lg:block
        ${isSidebarOpen ? 'block' : 'hidden'}
      `}>
        {/* Mobile Backdrop */}
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
        />
      </div>
      
      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 min-h-screen lg:ml-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
          {renderContent()}
        </div>
      </main>

      {/* Mobile Quick Action FAB - Repositioned to not block bottom content */}
      <button 
        onClick={() => handleTabChange('prescription')}
        className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 w-14 h-14 bg-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-50 text-white"
        title="Quick Prescription"
      >
        <FileText size={24} />
      </button>
    </div>
  );
};

export default App;