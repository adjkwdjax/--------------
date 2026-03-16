import { AuthResponse, BlogPost, Club, ForumTopic, GardenEntry, MapLocation, MarketplaceAd, Message, User } from '@/types/api';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Helper for fetch requests
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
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
    // Mock implementation for now
    return new Promise((resolve) => setTimeout(() => resolve({
      token: 'mock-token',
      user: { id: '1', username: 'Иван Садовод', email: 'ivan@example.com', rating: 4.8, createdAt: new Date().toISOString() }
    }), 500));
  },
  register: async (data: any): Promise<AuthResponse> => {
    return new Promise((resolve) => setTimeout(() => resolve({
      token: 'mock-token',
      user: { id: '1', username: data.username, email: data.email, rating: 0, createdAt: new Date().toISOString() }
    }), 500));
  }
};

export const blogService = {
  getPosts: async (): Promise<BlogPost[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', title: 'Как вырастить томаты на балконе', excerpt: 'Секреты выращивания сочных томатов в городских условиях.', content: 'Полный текст статьи...', authorId: '1', authorName: 'Мария', createdAt: new Date().toISOString(), tags: ['Томаты', 'Балкон'] },
      { id: '2', title: 'Лучшие сорта микрозелени', excerpt: 'Обзор самых быстрорастущих и полезных видов микрозелени.', content: 'Полный текст статьи...', authorId: '2', authorName: 'Алексей', createdAt: new Date().toISOString(), tags: ['Микрозелень', 'Здоровье'] }
    ]), 500));
  }
};

export const forumService = {
  getTopics: async (): Promise<ForumTopic[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([
      { id: '1', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '2', title: 'Выбор фитолампы', description: 'Какую лампу выбрать для рассады перцев?', authorId: '4', authorName: 'Сергей', createdAt: new Date().toISOString(), repliesCount: 8 },
      { id: '3', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '4', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '5', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '6', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '7', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '8', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '9', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '10', title: 'Выбор фитолампы', description: 'Какую лампу выбрать для рассады перцев?', authorId: '4', authorName: 'Сергей', createdAt: new Date().toISOString(), repliesCount: 8 },
      { id: '11', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '12', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '13', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '14', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '15', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 },
      { id: '16', title: 'Борьба с тлей на розах', description: 'Поделитесь экологичными методами.', authorId: '3', authorName: 'Елена', createdAt: new Date().toISOString(), repliesCount: 15 }
    ]), 500));
  }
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


