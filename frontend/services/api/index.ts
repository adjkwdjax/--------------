import { AuthResponse, BlogPost, Club, ForumReply, ForumTopic, GardenEntry, MapLocation, MarketplaceAd, Message, User } from '@/types/api';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

// Helper for fetch requests
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth-token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export const authService = {
  login: async (credentials: any): Promise<AuthResponse> => {
    return fetchApi<AuthResponse>('/auth/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
  register: async (data: any): Promise<AuthResponse> => {
    return fetchApi<AuthResponse>('/auth/register/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
};

export interface ProfileUpdatePayload {
  username?: string;
  email?: string;
  rate?: number;
}

export const profileService = {
  updateMe: async (payload: ProfileUpdatePayload): Promise<User> => {
    return fetchApi<User>('/profiles/me/', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
};

export const blogService = {
  getPosts: async (): Promise<BlogPost[]> => {
    return fetchApi<BlogPost[]>('/articles/');
  },
  getPost: async (slug: string): Promise<BlogPost> => {
    return fetchApi<BlogPost>(`/articles/${slug}/`);
  },
};

export const forumService = {
  getTopics: async (): Promise<ForumTopic[]> => {
    return fetchApi<ForumTopic[]>('/topics/');
  },
  getTopic: async (topicId: string): Promise<ForumTopic> => {
    return fetchApi<ForumTopic>(`/topics/${topicId}/`);
  },
  createTopic: async (payload: { title: string; description: string }): Promise<ForumTopic> => {
    return fetchApi<ForumTopic>('/topics/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  getPosts: async (topicId: string): Promise<ForumReply[]> => {
    return fetchApi<ForumReply[]>(`/topics/${topicId}/posts/`);
  },
  createPost: async (topicId: string, payload: { content: string }): Promise<ForumReply> => {
    return fetchApi<ForumReply>(`/topics/${topicId}/posts/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};

export const marketplaceService = {
  getAds: async (): Promise<MarketplaceAd[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', title: 'Отдам семена базилика', description: 'Собрал много семян фиолетового базилика, поделюсь.', category: 'Отдам даром', authorId: '1', authorName: 'Иван Садовод', createdAt: new Date().toISOString(), location: 'Центральный район' },
      { id: '2', title: 'Обменяю рассаду огурцов на томаты', description: 'Есть 5 кустиков сорта Зозуля.', category: 'Обмен', authorId: '5', authorName: 'Анна', createdAt: new Date().toISOString(), location: 'Северный район' }
    ]), 500));
  }
};

export const mapService = {
  getLocations: async (): Promise<MapLocation[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', title: 'Общественный сад "Зеленый уголок"', description: 'Место для совместного выращивания овощей.', lat: 55.7558, lng: 37.6173, type: 'Городской сад' },
      { id: '2', title: 'Точка обмена семенами', description: 'Ящик для обмена семенами у библиотеки.', lat: 55.7512, lng: 37.6184, type: 'Точка обмена' }
    ]), 500));
  }
};

export const diaryService = {
  getEntries: async (): Promise<GardenEntry[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', userId: '1', plantName: 'Томат Черри', description: 'Посадил семена в торфяные таблетки.', plantedAt: new Date().toISOString(), status: 'Семена' }
    ]), 3000));
  }
};

export const messageService = {
  getMessages: async (): Promise<Message[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', senderId: '2', senderName: 'Алексей', receiverId: '1', content: 'Привет! Еще актуально объявление про базилик?', createdAt: new Date().toISOString(), isRead: false }
    ]), 500));
  }
};

export const clubService = {
  getClubs: async (): Promise<Club[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', name: 'Клуб любителей томатов', description: 'Обсуждаем сорта, агротехнику и делимся урожаем.', membersCount: 120, isPrivate: false },
      { id: '2', name: 'Садоводы Центрального района', description: 'Локальное сообщество для обмена опытом и растениями.', membersCount: 45, isPrivate: true }
    ]), 500));
  }
};


