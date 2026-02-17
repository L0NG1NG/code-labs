
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import LifeCalendar from './components/LifeCalendar';
import AddPersonModal from './components/AddPersonModal';
import BottomNav from './components/BottomNav';
import { LifeObject, TimeUnit } from './types';
import { Calendar, Clock, Sparkles, Users, Trash2, UserCircle, Plus, Edit3 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const STORAGE_KEY = 'life_calendar_objects';

const App: React.FC = () => {
  const [people, setPeople] = useState<LifeObject[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [viewUnit, setViewUnit] = useState<TimeUnit>(TimeUnit.WEEK);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState<LifeObject | null>(null);
  const [quote, setQuote] = useState<string>('');
  const [isGeneratingQuote, setIsGeneratingQuote] = useState(false);
  const [activeTab, setActiveTab] = useState<'calendar' | 'manage'>('calendar');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setPeople(parsed);
        if (parsed.length > 0) setActiveId(parsed[0].id);
      } catch (e) {
        console.error("Failed to parse stored people", e);
      }
    } else {
      const defaultPerson: LifeObject = {
        id: '1',
        name: '我自己',
        birthDate: '1995-01-01',
        expectedLifespanYears: 80
      };
      setPeople([defaultPerson]);
      setActiveId('1');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
  }, [people]);

  const activePerson = useMemo(() => 
    people.find(p => p.id === activeId), 
  [people, activeId]);

  const fetchQuote = async () => {
    if (!activePerson || isGeneratingQuote) return;
    setIsGeneratingQuote(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const birth = new Date(activePerson.birthDate);
      const age = new Date().getFullYear() - birth.getFullYear();
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `作为一个生命哲学大师，给一个${age}岁的人写一句关于珍惜时间、感悟生命意义的短句（中文，20字以内）。`,
        config: {
          temperature: 0.8,
          topP: 0.9,
        }
      });
      setQuote(response.text || '每一个瞬间，都是余生最年轻的一刻。');
    } catch (error) {
      console.error("Quote generation failed", error);
      setQuote('每一个瞬间，都是余生最年轻的一刻。');
    } finally {
      setIsGeneratingQuote(false);
    }
  };

  useEffect(() => {
    if (activeId) fetchQuote();
  }, [activeId]);

  const handleSavePerson = (newPersonData: Omit<LifeObject, 'id'>) => {
    if (editingPerson) {
      const updated = people.map(p => p.id === editingPerson.id ? { ...p, ...newPersonData } : p);
      setPeople(updated);
      setEditingPerson(null);
    } else {
      const newPerson: LifeObject = {
        ...newPersonData,
        id: Math.random().toString(36).substr(2, 9),
      };
      setPeople([...people, newPerson]);
      setActiveId(newPerson.id);
      setActiveTab('calendar');
    }
    setIsModalOpen(false);
  };

  const handleEditClick = (person: LifeObject) => {
    setEditingPerson(person);
    setIsModalOpen(true);
  };

  const handleDeletePerson = (id: string) => {
    const updated = people.filter(p => p.id !== id);
    setPeople(updated);
    if (activeId === id) {
      setActiveId(updated.length > 0 ? updated[0].id : null);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-x-hidden">
      <Sidebar
        people={people}
        activeId={activeId}
        onSelect={setActiveId}
        onAdd={() => { setEditingPerson(null); setIsModalOpen(true); }}
        onEdit={handleEditClick}
        onDelete={handleDeletePerson}
      />

      <main className="flex-1 lg:ml-64 p-4 sm:p-8 pb-24 lg:pb-8 max-w-7xl w-full mx-auto">
        {activeTab === 'calendar' ? (
          activePerson ? (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 bg-white rounded-2xl shadow-sm border border-slate-200">
                    <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">{activePerson.name}</h1>
                    <p className="text-slate-400 text-xs sm:text-sm flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      珍惜当下，不负余生
                    </p>
                  </div>
                </div>

                <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex overflow-x-auto no-scrollbar">
                  {(Object.values(TimeUnit) as TimeUnit[]).map((unit) => (
                    <button
                      key={unit}
                      onClick={() => setViewUnit(unit)}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                        viewUnit === unit
                          ? 'bg-slate-800 text-white shadow-md'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {unit === TimeUnit.WEEK ? '周' : unit === TimeUnit.MONTH ? '月' : '年'}
                    </button>
                  ))}
                </div>
              </div>

              <div 
                onClick={fetchQuote}
                className="bg-gradient-to-br from-indigo-600 to-purple-700 p-5 sm:p-6 rounded-2xl text-white shadow-lg shadow-indigo-100 relative overflow-hidden group cursor-pointer active:scale-[0.98] transition-all"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                  <Sparkles className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-indigo-100 text-[10px] font-bold uppercase tracking-widest mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    生命感悟
                  </div>
                  <p className="text-lg sm:text-xl font-medium italic leading-relaxed">
                    {isGeneratingQuote ? '思考中...' : `“${quote}”`}
                  </p>
                </div>
              </div>

              <LifeCalendar person={activePerson} unit={viewUnit} />
            </div>
          ) : (
            <div className="h-full min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">开始你的生命记录</h3>
              <p className="text-slate-400 text-sm max-w-xs mb-6">点击下方“+”号添加一个你想观察的生命对象。</p>
            </div>
          )
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">管理生命对象</h2>
            {people.map(person => (
              <div 
                key={person.id}
                onClick={() => { setActiveId(person.id); setActiveTab('calendar'); }}
                className={`p-4 rounded-2xl bg-white border flex items-center justify-between shadow-sm active:bg-slate-50 transition-colors ${activeId === person.id ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-100'}`}
              >
                <div className="flex items-center gap-3">
                  <UserCircle className="w-10 h-10 text-slate-400" />
                  <div>
                    <div className="font-bold text-slate-800">{person.name}</div>
                    <div className="text-xs text-slate-400">
                      {person.birthDate} 出生 
                      {person.expectedLifespanYears ? ` · 预期 ${person.expectedLifespanYears} 岁` : ' · 未设预期寿命'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleEditClick(person); }}
                    className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDeletePerson(person.id); }}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
            <button 
              onClick={() => { setEditingPerson(null); setIsModalOpen(true); }}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 font-medium flex items-center justify-center gap-2 hover:bg-white transition-colors"
            >
              <Plus className="w-5 h-5" />
              添加更多对象
            </button>
          </div>
        )}
      </main>

      <BottomNav 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAdd={() => { setEditingPerson(null); setIsModalOpen(true); }}
        onManage={() => setActiveTab('manage')}
        onSettings={() => {}}
      />

      {isModalOpen && (
        <AddPersonModal
          onClose={() => { setIsModalOpen(false); setEditingPerson(null); }}
          onSave={handleSavePerson}
          initialData={editingPerson || undefined}
        />
      )}
    </div>
  );
};

export default App;
