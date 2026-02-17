
import React from 'react';
import { LayoutGrid, Users, Plus, Settings } from 'lucide-react';

interface BottomNavProps {
  onAdd: () => void;
  onManage: () => void;
  onSettings: () => void;
  activeTab: 'calendar' | 'manage';
  setActiveTab: (tab: 'calendar' | 'manage') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onAdd, onManage, onSettings, activeTab, setActiveTab }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 pb-safe">
      <button 
        onClick={() => setActiveTab('calendar')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'calendar' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <LayoutGrid className="w-6 h-6" />
        <span className="text-[10px] font-medium">视图</span>
      </button>
      
      <button 
        onClick={onAdd}
        className="flex flex-col items-center justify-center w-12 h-12 bg-indigo-600 rounded-full text-white shadow-lg -mt-8 active:scale-90 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>

      <button 
        onClick={() => setActiveTab('manage')}
        className={`flex flex-col items-center gap-1 ${activeTab === 'manage' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <Users className="w-6 h-6" />
        <span className="text-[10px] font-medium">对象</span>
      </button>
    </div>
  );
};

export default BottomNav;
