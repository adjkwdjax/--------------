'use client';

import { useEffect, useState } from 'react';
import { messageService } from '@/services/api';
import { Message } from '@/types/api';
import { Search, Send, User, Clock, Check, CheckCheck } from 'lucide-react';
import { cn } from '@/components/layout/AppLayout';

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    messageService.getMessages().then((data) => {
      setMessages(data);
      setLoading(false);
    });
  }, []);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  return (
    <div className="space-y-8 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Сообщения</h1>
          <p className="text-stone-600 mt-2">Личные сообщения и договоренности об обмене.</p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden flex flex-col md:flex-row min-h-0">
        {/* Sidebar */}
        <div className="w-full md:w-80 border-r border-stone-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-stone-200">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-stone-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-2 border border-stone-200 rounded-xl leading-5 bg-stone-50 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-shadow"
                placeholder="Поиск диалогов..."
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-4 space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-3 animate-pulse">
                    <div className="w-12 h-12 bg-stone-200 rounded-full shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                      <div className="h-4 bg-stone-200 rounded w-1/2" />
                      <div className="h-3 bg-stone-200 rounded w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {messages.map((msg) => (
                  <button
                    key={msg.id}
                    className="w-full text-left p-4 hover:bg-stone-50 transition-colors flex gap-3 items-start group"
                  >
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                      <User className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-stone-900 truncate group-hover:text-emerald-700 transition-colors">
                          {msg.senderName}
                        </h4>
                        <span className="text-xs text-stone-400 whitespace-nowrap ml-2">
                          {formatDate(msg.createdAt)}
                        </span>
                      </div>
                      <p className={cn(
                        "text-sm line-clamp-1",
                        msg.isRead ? "text-stone-500" : "text-stone-900 font-medium"
                      )}>
                        {msg.content}
                      </p>
                    </div>
                    {!msg.isRead && (
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-stone-50/50 hidden md:flex">
          {/* Chat Header */}
          <div className="h-16 border-b border-stone-200 bg-white px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900">Алексей</h3>
                <p className="text-xs text-emerald-600 font-medium">В сети</p>
              </div>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex flex-col items-center mb-8">
              <span className="px-3 py-1 bg-stone-200 text-stone-600 text-xs font-medium rounded-full">
                Сегодня
              </span>
            </div>
            
            {messages.map((msg) => (
              <div key={msg.id} className="flex gap-4 max-w-[80%]">
                <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-auto">
                  <User className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <div className="bg-white border border-stone-200 p-4 rounded-2xl rounded-bl-sm shadow-sm">
                    <p className="text-stone-800 text-sm leading-relaxed">
                      {msg.content}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 pl-1">
                    <Clock className="h-3 w-3" />
                    {formatDate(msg.createdAt)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-stone-200 shrink-0">
            <div className="flex items-end gap-2">
              <div className="flex-1 bg-stone-50 border border-stone-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 transition-shadow">
                <textarea
                  className="w-full bg-transparent border-none focus:ring-0 resize-none p-2 text-sm text-stone-900 placeholder-stone-400"
                  rows={2}
                  placeholder="Написать сообщение..."
                />
              </div>
              <button className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl transition-colors shrink-0 flex items-center justify-center shadow-sm">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
