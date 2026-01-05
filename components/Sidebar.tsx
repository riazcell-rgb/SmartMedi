
import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Calendar, 
  Video, 
  Stethoscope, 
  Settings,
  LogOut,
  Pill
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'prescription', label: 'Prescription Builder', icon: FileText },
    { id: 'manage-medicines', label: 'Medicine Database', icon: Pill },
    { id: 'patients', label: 'Patients History', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'telemedicine', label: 'Telemedicine', icon: Video },
    { id: 'chambers', label: 'Manage Chambers', icon: Stethoscope },
  ];

  return (
    <div className="w-64 h-full bg-dark-800 border-r border-dark-700 flex flex-col fixed left-0 top-0 z-[120] lg:z-auto">
      <div className="p-6 hidden lg:block">
        <h1 className="text-2xl font-bold text-gold flex items-center gap-2">
          <Stethoscope className="text-primary" />
          Smart<span className="text-white">Medi</span>
        </h1>
      </div>
      
      {/* Mobile Menu Logo */}
      <div className="p-6 lg:hidden border-b border-dark-700">
        <h1 className="text-xl font-bold text-gold">Navigation</h1>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'text-gray-400 hover:bg-dark-700 hover:text-white'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-gold' : ''} />
            <span className="font-medium text-sm lg:text-base">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-700 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white transition-colors text-sm lg:text-base">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 transition-colors text-sm lg:text-base">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;