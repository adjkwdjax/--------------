'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { User, Star, Settings, Bell, Shield, MapPin } from 'lucide-react';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Личный кабинет</h1>
        <p className="text-stone-600 mt-2">Управление профилем и настройками.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 text-center">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-12 w-12" />
            </div>
            <h2 className="text-xl font-bold text-stone-900">{user.username}</h2>
            <p className="text-stone-500 text-sm mb-4">{user.email}</p>
            
            <div className="flex items-center justify-center gap-2 text-amber-500 mb-6">
              <Star className="h-5 w-5 fill-current" />
              <span className="font-bold text-lg">{user.rating}</span>
              <span className="text-stone-400 text-sm">(рейтинг)</span>
            </div>

            <button className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-xl transition-colors">
              Редактировать профиль
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 space-y-4">
            <h3 className="font-bold text-stone-900">Статистика</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500">Записей в дневнике</span>
                <span className="font-medium text-stone-900">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Успешных обменов</span>
                <span className="font-medium text-stone-900">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Сообщений на форуме</span>
                <span className="font-medium text-stone-900">34</span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings & Activity */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <h3 className="text-lg font-bold text-stone-900 mb-6">Настройки аккаунта</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl border border-stone-100 hover:border-emerald-200 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-stone-100 text-stone-600 rounded-full flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-stone-900">Уведомления</h4>
                    <p className="text-sm text-stone-500">Настройка email и push-уведомлений</p>
                  </div>
                </div>
                <Settings className="h-5 w-5 text-stone-400" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-stone-100 hover:border-emerald-200 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-stone-100 text-stone-600 rounded-full flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-stone-900">Безопасность</h4>
                    <p className="text-sm text-stone-500">Пароль и двухфакторная аутентификация</p>
                  </div>
                </div>
                <Settings className="h-5 w-5 text-stone-400" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-stone-100 hover:border-emerald-200 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-stone-100 text-stone-600 rounded-full flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-stone-900">Локация</h4>
                    <p className="text-sm text-stone-500">Ваш район для удобного поиска обмена</p>
                  </div>
                </div>
                <Settings className="h-5 w-5 text-stone-400" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <h3 className="text-lg font-bold text-stone-900 mb-6">Недавняя активность</h3>
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-emerald-100 pb-6">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-400 border-4 border-white" />
                <p className="text-sm text-stone-500 mb-1">Сегодня, 14:30</p>
                <p className="text-stone-900 font-medium">Добавлена новая запись в дневник посадок</p>
                <p className="text-stone-600 text-sm mt-1">&quot;Всходы томатов сорта Балконное чудо&quot;</p>
              </div>
              <div className="relative pl-6 border-l-2 border-emerald-100 pb-6">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-stone-300 border-4 border-white" />
                <p className="text-sm text-stone-500 mb-1">Вчера, 18:15</p>
                <p className="text-stone-900 font-medium">Оставлен комментарий на форуме</p>
                <p className="text-stone-600 text-sm mt-1">В теме &quot;Выбор фитолампы&quot;</p>
              </div>
              <div className="relative pl-6">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-stone-300 border-4 border-white" />
                <p className="text-sm text-stone-500 mb-1">3 дня назад</p>
                <p className="text-stone-900 font-medium">Успешный обмен семенами</p>
                <p className="text-stone-600 text-sm mt-1">Получен отзыв 5 звезд от пользователя Анна</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
