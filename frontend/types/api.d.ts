export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  rating: number;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  imageUrl?: string;
  tags: string[];
}

export interface ForumTopic {
  id: string;
  title: string;
  description: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  repliesCount: number;
}

export interface ForumReply {
  id: string;
  topicId: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export type MarketplaceCategory = 'Отдам даром' | 'Обмен' | 'Ищу';

export interface MarketplaceAd {
  id: string;
  title: string;
  description: string;
  category: MarketplaceCategory;
  authorId: string;
  authorName: string;
  createdAt: string;
  imageUrl?: string;
  location?: string;
}

export interface GardenEntry {
  id: string;
  userId: string;
  plantName: string;
  description: string;
  plantedAt: string;
  imageUrl?: string;
  status: 'Семена' | 'Рассада' | 'Взрослое растение' | 'Урожай';
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  membersCount: number;
  isPrivate: boolean;
}

export interface MapLocation {
  id: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  type: 'Точка обмена' | 'Городской сад';
}
