'use client';

import { useEffect, useState } from 'react';
import { clubService } from '@/services/api';
import { Club } from '@/types/api';
import { Users, Lock, Unlock, Search, PlusCircle } from 'lucide-react';
import { cn } from '@/components/layout/AppLayout';

export default function ClubsPage() {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    clubService.getClubs().then((data) => {
      setClubs(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Клубы по интересам</h1>
          <p className="text-stone-600 mt-2">Закрытые сообщества для обмена опытом и совместных закупок.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-stone-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-xl leading-5 bg-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-shadow"
              placeholder="Поиск клубов..."
            />
          </div>
          <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors whitespace-nowrap">
            <PlusCircle className="h-5 w-5 mr-2" />
            Создать клуб
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-stone-100 p-6 h-48 animate-pulse">
              <div className="h-6 bg-stone-200 rounded w-3/4 mb-4" />
              <div className="h-4 bg-stone-200 rounded w-full mb-2" />
              <div className="h-4 bg-stone-200 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club) => (
            <div key={club.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                  <Users className="h-6 w-6" />
                </div>
                <span className={cn(
                  "px-2.5 py-1 text-xs font-medium rounded-md shadow-sm flex items-center gap-1.5",
                  club.isPrivate ? "bg-stone-100 text-stone-700" : "bg-emerald-50 text-emerald-700"
                )}>
                  {club.isPrivate ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                  {club.isPrivate ? 'Закрытый' : 'Открытый'}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors line-clamp-1">
                {club.name}
              </h3>
              <p className="text-sm text-stone-600 mb-6 line-clamp-2 flex-1">
                {club.description}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
                <div className="flex items-center gap-1.5 text-sm text-stone-500">
                  <Users className="h-4 w-4" />
                  <span>{club.membersCount} участников</span>
                </div>
                <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  {club.isPrivate ? 'Подать заявку' : 'Вступить'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
