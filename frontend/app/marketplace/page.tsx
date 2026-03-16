'use client';

import { useEffect, useState } from 'react';
import { marketplaceService } from '@/services/api';
import { MarketplaceAd, MarketplaceCategory } from '@/types/api';
import { Search, MapPin, User, Clock, Filter } from 'lucide-react';
import { cn } from '@/components/layout/AppLayout';

const categories: MarketplaceCategory[] = ['Отдам даром', 'Обмен', 'Ищу'];

export default function MarketplacePage() {
  const [ads, setAds] = useState<MarketplaceAd[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<MarketplaceCategory | 'Все'>('Все');

  useEffect(() => {
    marketplaceService.getAds().then((data) => {
      setAds(data);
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

  const filteredAds = activeCategory === 'Все' 
    ? ads 
    : ads.filter(ad => ad.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Доска объявлений</h1>
          <p className="text-stone-600 mt-2">Обмен семенами, рассадой и инвентарем.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-stone-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-stone-200 rounded-xl leading-5 bg-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-shadow"
              placeholder="Поиск объявлений..."
            />
          </div>
          <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 rounded-xl transition-colors whitespace-nowrap">
            <Filter className="h-5 w-5 mr-2" />
            Фильтры
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 gap-2 hide-scrollbar">
        <button
          onClick={() => setActiveCategory('Все')}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
            activeCategory === 'Все'
              ? "bg-emerald-600 text-white"
              : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
          )}
        >
          Все объявления
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              activeCategory === cat
                ? "bg-emerald-600 text-white"
                : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Ads Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-stone-100 p-4 h-72 animate-pulse">
              <div className="bg-stone-200 h-32 rounded-xl mb-4" />
              <div className="h-6 bg-stone-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-stone-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAds.map((ad) => (
            <div key={ad.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col group">
              <div className="aspect-[4/3] bg-stone-100 relative">
                <img 
                  src={`https://picsum.photos/seed/ad${ad.id}/600/400`} 
                  alt={ad.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className={cn(
                    "px-2.5 py-1 text-xs font-medium rounded-md shadow-sm",
                    ad.category === 'Отдам даром' && "bg-emerald-100 text-emerald-800",
                    ad.category === 'Обмен' && "bg-blue-100 text-blue-800",
                    ad.category === 'Ищу' && "bg-amber-100 text-amber-800"
                  )}>
                    {ad.category}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-stone-900 mb-2 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                  {ad.title}
                </h3>
                <p className="text-sm text-stone-600 mb-4 line-clamp-2 flex-1">
                  {ad.description}
                </p>
                <div className="space-y-2 text-sm text-stone-500 pt-4 border-t border-stone-100 mt-auto">
                  {ad.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-stone-400" />
                      <span className="truncate">{ad.location}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-stone-400" />
                      <span className="truncate">{ad.authorName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Clock className="h-3.5 w-3.5 text-stone-400" />
                      {formatDate(ad.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
