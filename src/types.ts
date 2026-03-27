export interface IdentifyResponse {
  image: string;
  flowers: FlowerInfo[];
}

export interface FlowerInfo {
  name: string;
  scientificName: string;
  confidence: number;
  description: string;
  care: {
    family: string;
    bloomTime: string;
    water: string;
    light: string;
  };
  image?: string;
}

export interface RecentRecord {
  id: string;
  name: string;
  image: string;
  date: string;
  scientificName?: string;
  description?: string;
  family?: string;
  bloomTime?: string;
  water?: string;
  light?: string;
}

export type AppState = 'home' | 'result' | 'loading' | 'history';
