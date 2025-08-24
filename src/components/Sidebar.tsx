import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  UserCog, 
  FileText, 
  Calculator,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onModuleChange }) => {
  const modules = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'planning', label: 'Planning journalier', icon: Calendar },
    { id: 'team', label: 'Planning équipe', icon: Users },
    { id: 'patients', label: 'Patients', icon: UserCog },
    { id: 'transmissions', label: 'Transmissions', icon: FileText },
    { id: 'billing', label: 'Cotation & CA', icon: Calculator },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-10">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Stethoscope className="w-8 h-8 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900">NurseFlow</h1>
        </div>
        <p className="text-sm text-gray-600 mt-1">Gestion cabinet infirmier</p>
      </div>
      
      <nav className="p-4">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 mb-2 ${
                activeModule === module.id
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{module.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 font-semibold text-sm">MJ</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">Marie Jeanne</p>
            <p className="text-sm text-gray-600">IDEL - Cabinet Santé+</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;