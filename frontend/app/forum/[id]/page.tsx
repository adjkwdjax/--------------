'use client';

import { useEffect, useState, use, useMemo } from 'react';
import { forumService } from '@/services/api';
import { ForumTopic, ForumReply } from '@/types/api';
import { User, Clock, ArrowLeft, MessageSquare, ThumbsUp, Reply } from 'lucide-react';
import Link from 'next/link';

export default function ForumTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [topic, setTopic] = useState<ForumTopic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    forumService.getTopics().then((data) => {
      const found = data.find(t => t.id === resolvedParams.id);
      if (found) {
        setTopic(found);
      }
      setLoading(false);
    });
  }, [resolvedParams.id]);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  // Mock replies
  const replies = useMemo(() => [
    { id: '1', topicId: resolvedParams.id, content: 'Я использую настой чеснока и мыла. Отлично помогает!', authorId: '5', authorName: 'Анна', createdAt: '2026-03-12T18:00:00.000Z' },
    { id: '2', topicId: resolvedParams.id, content: 'Согласен с Анной. Еще можно попробовать золу.', authorId: '6', authorName: 'Петр', createdAt: '2026-03-12T18:30:00.000Z' },
  ], [resolvedParams.id]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-6 bg-stone-200 rounded w-32" />
        <div className="h-12 bg-stone-200 rounded w-3/4" />
        <div className="h-32 bg-stone-200 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-24 bg-stone-200 rounded-2xl" />
          <div className="h-24 bg-stone-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-stone-900 mb-4">Тема не найдена</h1>
        <Link href="/forum" className="text-emerald-600 hover:text-emerald-700 font-medium">
          Вернуться на форум
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link href="/forum" className="inline-flex items-center text-stone-500 hover:text-stone-900 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Назад к списку тем
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
        {/* Original Post */}
        <div className="p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-stone-900 mb-6">
            {topic.title}
          </h1>
          
          <div className="flex gap-4 md:gap-6">
            <div className="flex flex-col items-center shrink-0">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                <User className="h-6 w-6" />
              </div>
              <span className="text-sm font-bold text-stone-900 text-center w-20 truncate">
                {topic.authorName}
              </span>
              <span className="text-xs text-stone-500">Автор</span>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-xs text-stone-400 mb-4">
                <Clock className="h-3.5 w-3.5" />
                <time dateTime={topic.createdAt}>
                  {formatDate(topic.createdAt)}
                </time>
              </div>
              
              <div className="prose prose-stone max-w-none">
                <p className="text-stone-800 leading-relaxed text-lg">
                  {topic.description}
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                <button className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-emerald-600 transition-colors">
                  <ThumbsUp className="h-4 w-4" />
                  Полезно
                </button>
                <button className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-emerald-600 transition-colors">
                  <Reply className="h-4 w-4" />
                  Ответить
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Replies Header */}
        <div className="bg-stone-50 px-6 py-4 border-y border-stone-200 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-stone-500" />
          <h2 className="font-bold text-stone-900">
            Ответы ({topic.repliesCount})
          </h2>
        </div>

        {/* Replies List */}
        <div className="divide-y divide-stone-100">
          {replies.map((reply) => (
            <div key={reply.id} className="p-6 md:p-8 flex gap-4 md:gap-6">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-10 h-10 bg-stone-100 text-stone-600 rounded-full flex items-center justify-center mb-2">
                  <User className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-stone-900 text-center w-20 truncate">
                  {reply.authorName}
                </span>
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-xs text-stone-400 mb-2">
                  <Clock className="h-3.5 w-3.5" />
                  <time dateTime={reply.createdAt}>
                    {formatDate(reply.createdAt)}
                  </time>
                </div>
                
                <div className="prose prose-stone max-w-none">
                  <p className="text-stone-800 leading-relaxed">
                    {reply.content}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 pt-4">
                  <button className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-emerald-600 transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    Полезно
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Form */}
        <div className="p-6 md:p-8 bg-stone-50 border-t border-stone-200">
          <h3 className="font-bold text-stone-900 mb-4">Ваш ответ</h3>
          <div className="space-y-4">
            <textarea
              className="w-full p-4 border border-stone-200 rounded-2xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow resize-none"
              rows={4}
              placeholder="Напишите свой ответ здесь..."
            />
            <div className="flex justify-end">
              <button className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors">
                Отправить ответ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
