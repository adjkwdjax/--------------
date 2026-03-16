'use client';

import { useEffect, useState } from 'react';
import { diaryService } from '@/services/api';
import { GardenEntry } from '@/types/api';
import { PlusCircle, Sprout, Calendar, Image as ImageIcon, MoreVertical } from 'lucide-react';
import { cn } from '@/components/layout/AppLayout';

export default function DiaryPage() {
  const [entries, setEntries] = useState<GardenEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    diaryService.getEntries().then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, []);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Дневник посадок</h1>
          <p className="text-stone-600 mt-2">Ведите учет своих растений, от семечка до урожая.</p>
        </div>
        
        <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors whitespace-nowrap">
          <PlusCircle className="h-5 w-5 mr-2" />
          Новая запись
        </button>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-stone-100 p-4 h-64 animate-pulse">
              <div className="bg-stone-200 h-32 rounded-xl mb-4" />
              <div className="h-6 bg-stone-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-stone-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col group">
              <div className="aspect-[4/3] bg-stone-100 relative flex items-center justify-center">
                {entry.imageUrl ? (
                  <img 
                    src={entry.imageUrl} 
                    alt={entry.plantName}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="text-stone-400 flex flex-col items-center gap-2">
                    <ImageIcon className="h-12 w-12 opacity-50" />
                    <span className="text-sm font-medium">Нет фото</span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <button className="p-1.5 bg-white/80 backdrop-blur-sm rounded-lg text-stone-600 hover:text-stone-900 transition-colors">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-stone-900 line-clamp-1 group-hover:text-emerald-700 transition-colors">
                    {entry.plantName}
                  </h3>
                  <span className={cn(
                    "px-2.5 py-1 text-xs font-medium rounded-md shadow-sm whitespace-nowrap ml-2",
                    entry.status === 'Семена' && "bg-amber-100 text-amber-800",
                    entry.status === 'Рассада' && "bg-emerald-100 text-emerald-800",
                    entry.status === 'Взрослое растение' && "bg-blue-100 text-blue-800",
                    entry.status === 'Урожай' && "bg-purple-100 text-purple-800"
                  )}>
                    {entry.status}
                  </span>
                </div>
                <p className="text-sm text-stone-600 mb-4 line-clamp-2 flex-1">
                  {entry.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-stone-500 pt-4 border-t border-stone-100 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-stone-400" />
                    <time dateTime={entry.plantedAt}>
                      {formatDate(entry.plantedAt)}
                    </time>
                  </div>
                  <div className="flex items-center gap-1.5 ml-auto">
                    <Sprout className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-700 font-medium">Посажено</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Empty state / Add new card */}
          <button className="bg-stone-50 rounded-2xl border-2 border-dashed border-stone-200 hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors flex flex-col items-center justify-center p-8 min-h-[320px] group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
              <PlusCircle className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 mb-1">Добавить растение</h3>
            <p className="text-sm text-stone-500 text-center">
              Начните вести дневник для нового растения
            </p>
          </button>
        </div>
      )}
    </div>
  );
}
