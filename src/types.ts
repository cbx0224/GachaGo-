export interface GachaResult {
  id: string;
  destination: string;
  food: string;
  activity: string;
  budget: number;
  imageUrl: string;
  description: string;
  unlockedAt: number;
  isCompleted: boolean;
  photoUrl?: string;
  userId: string;
  userName?: string;
  userAvatar?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

export type Page = 'gacha' | 'result' | 'adventures' | 'community';
