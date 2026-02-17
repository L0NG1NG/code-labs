
import React from 'react';
import { LifeObject } from '../types';
import { Users, Plus, UserCircle, Trash2, Edit3 } from 'lucide-react';

interface SidebarProps {
  people: LifeObject[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onEdit: (person: LifeObject) => void;
  onDelete: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ people, activeId, onSelect, onAdd, onEdit, onDelete }) => {
  return (
    <div className="hidden lg:flex w-64 bg-white border-r border-slate-200 h-screen flex-col fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-slate-100 flex items-center gap-2">
        <div className="bg-indigo-600 p-1.5 rounded-lg">
          <Users className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-slate-800">生命历程</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3">
        <div className="mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          目标对象
        </div>
        <div className="space-y-1">
          {people.map((person) => (
            <div
              key={person.id}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                activeId === person.id
                  ? 'bg-indigo-50 text-indigo-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
              onClick={() => onSelect(person.id)}
            >
              <div className="flex items-center gap-2 overflow-hidden flex-1">
                <UserCircle className={`w-5 h-5 flex-shrink-0 ${activeId === person.id ? 'text-indigo-500' : 'text-slate-400'}`} />
                <span className="truncate text-sm">{person.name}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(person);
                  }}
                  className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(person.id);
                  }}
                  className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all font-semibold shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          添加新对象
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
