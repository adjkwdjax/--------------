'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Sprout, Droplets, Sun } from 'lucide-react';
import { cn } from '@/components/layout/AppLayout';

const tasks = [
  { date: new Date(), title: 'Полив рассады томатов', type: 'water' },
  { date: new Date(new Date().setDate(new Date().getDate() + 2)), title: 'Посадка семян базилика', type: 'plant' },
  { date: new Date(new Date().setDate(new Date().getDate() + 5)), title: 'Подкормка микрозелени', type: 'care' },
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);
  
  const daysInMonth = monthEnd.getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));

  const isSameMonth = (d1: Date, d2: Date) => d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
  const isSameDay = (d1: Date, d2: Date) => d1.getDate() === d2.getDate() && isSameMonth(d1, d2);
  const isToday = (d: Date) => isSameDay(d, new Date());

  const monthName = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(currentDate);

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Календарь Садовода</h1>
        <p className="text-stone-600 mt-2">Планируйте посадки, полив и уход за растениями.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-stone-50/50">
          <h2 className="text-xl font-semibold text-stone-800 capitalize">
            {monthName}
          </h2>
          <div className="flex space-x-2">
            <button onClick={prevMonth} className="p-2 rounded-full hover:bg-stone-200 transition-colors text-stone-600">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={nextMonth} className="p-2 rounded-full hover:bg-stone-200 transition-colors text-stone-600">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 border-b border-stone-200 bg-stone-50">
          {weekDays.map((day) => (
            <div key={day} className="py-3 text-center text-sm font-medium text-stone-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 auto-rows-fr bg-stone-200 gap-px">
          {/* Padding for first day of month */}
          {Array.from({ length: (monthStart.getDay() + 6) % 7 }).map((_, i) => (
            <div key={`empty-${i}`} className="bg-white min-h-[120px] p-2 opacity-50" />
          ))}

          {days.map((day, i) => {
            const dayTasks = tasks.filter(task => isSameDay(task.date, day));
            
            return (
              <div
                key={day.toString()}
                className={cn(
                  "bg-white min-h-[120px] p-2 transition-colors hover:bg-stone-50",
                  !isSameMonth(day, monthStart) && "text-stone-400 bg-stone-50/50",
                  isToday(day) && "bg-emerald-50/30"
                )}
              >
                <div className="flex justify-between items-start">
                  <span className={cn(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                    isToday(day) ? "bg-emerald-600 text-white" : "text-stone-700"
                  )}>
                    {day.getDate()}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {dayTasks.map((task, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "px-2 py-1 text-xs rounded-md flex items-center gap-1.5 truncate",
                        task.type === 'water' && "bg-blue-100 text-blue-700",
                        task.type === 'plant' && "bg-emerald-100 text-emerald-700",
                        task.type === 'care' && "bg-amber-100 text-amber-700"
                      )}
                      title={task.title}
                    >
                      {task.type === 'water' && <Droplets className="h-3 w-3 flex-shrink-0" />}
                      {task.type === 'plant' && <Sprout className="h-3 w-3 flex-shrink-0" />}
                      {task.type === 'care' && <Sun className="h-3 w-3 flex-shrink-0" />}
                      <span className="truncate">{task.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
