
import React, { useMemo } from 'react';
import { TimeUnit, LifeObject } from '../types';
import { calculateLifeStats } from '../utils/dateUtils';
import { Info } from 'lucide-react';

interface LifeCalendarProps {
  person: LifeObject;
  unit: TimeUnit;
}

const LifeCalendar: React.FC<LifeCalendarProps> = ({ person, unit }) => {
  const stats = useMemo(() => {
    return calculateLifeStats(new Date(person.birthDate), person.expectedLifespanYears, unit);
  }, [person, unit]);

  const grid = useMemo(() => {
    const items = [];
    // If no total lifespan, we just show what has passed plus a few empty ones for visual balance
    const displayTotal = stats.total ?? (stats.spent + (unit === TimeUnit.WEEK ? 52 : unit === TimeUnit.MONTH ? 12 : 5));
    
    for (let i = 0; i < displayTotal; i++) {
      const isPast = i < stats.spent;
      const isFuturePlaceholder = stats.total === null && i >= stats.spent;
      
      let boxClasses = "rounded-[1px] transition-colors duration-500 ";
      if (unit === TimeUnit.WEEK) {
        boxClasses += "w-[6px] h-[6px] sm:w-[8px] sm:h-[8px]";
      } else if (unit === TimeUnit.MONTH) {
        boxClasses += "w-[10px] h-[10px] sm:w-[14px] sm:h-[14px]";
      } else {
        boxClasses += "w-4 h-4 sm:w-6 sm:h-6";
      }

      items.push(
        <div
          key={i}
          className={`${boxClasses} ${
            isPast 
              ? 'bg-slate-800 shadow-[0_0_1px_rgba(0,0,0,0.1)]' 
              : isFuturePlaceholder
              ? 'bg-slate-50 border border-dashed border-slate-200 opacity-40'
              : 'bg-slate-100 border border-slate-200'
          }`}
          title={isPast ? `${unit} ${i + 1} (已过)` : isFuturePlaceholder ? '未设置预期寿命' : `${unit} ${i + 1} (剩余)`}
        />
      );
    }
    return items;
  }, [stats, unit]);

  const containerMaxWidth = useMemo(() => {
    switch (unit) {
      case TimeUnit.YEAR: return 'max-w-md';
      case TimeUnit.MONTH: return 'max-w-2xl';
      case TimeUnit.WEEK: return 'max-w-4xl';
      default: return '';
    }
  }, [unit]);

  const unitLabel = unit === TimeUnit.WEEK ? '周' : unit === TimeUnit.MONTH ? '月' : '年';

  return (
    <div className={`bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 mx-auto w-full ${containerMaxWidth}`}>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 leading-none">{person.name}</h2>
          <p className="text-slate-400 text-xs mt-2 font-medium">
            {new Date(person.birthDate).getFullYear()}年 出生
            {person.expectedLifespanYears ? ` · 预期寿命 ${person.expectedLifespanYears} 岁` : ' · 未设置预期寿命'}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 text-white rounded-md">
            <span>已过 {stats.spent} {unitLabel}</span>
          </div>
          {stats.remaining !== null && (
            <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-500 rounded-md border border-slate-200">
              <span>剩余 {stats.remaining} {unitLabel}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center overflow-hidden py-2">
        <div className="flex flex-wrap gap-[2px] sm:gap-1.5 justify-start">
          {grid}
        </div>
      </div>

      {stats.percentage !== null ? (
        <div className="mt-8 flex items-center gap-4">
          <div className="flex-1">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-1000 ease-out"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-slate-500 tabular-nums">
            {stats.percentage.toFixed(1)}%
          </span>
        </div>
      ) : (
        <div className="mt-8 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-center gap-3">
          <Info className="w-4 h-4 text-indigo-400 flex-shrink-0" />
          <p className="text-[10px] sm:text-xs text-indigo-600 leading-snug">
            编辑该对象并设置<b>预期寿命</b>，即可解锁完整网格预览、剩余时间统计及生命进度条。
          </p>
        </div>
      )}
    </div>
  );
};

export default LifeCalendar;
