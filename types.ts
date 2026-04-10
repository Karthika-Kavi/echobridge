export type Language = 'en' | 'ta';

export interface MessageItem {
  id: string;
  icon: string;
  label: {
    en: string;
    ta: string;
  };
  message: {
    en: string;
    ta: string;
  };
  color?: string;
}

export interface Category {
  id: string;
  icon: string;
  label: {
    en: string;
    ta: string;
  };
  items: MessageItem[];
  color: string;
}

export interface UserProfile {
  name: string;
  disabilityType: 'mute' | 'deaf' | 'deaf-mute';
  gender: 'male' | 'female';
}

export interface AppSettings {
  language: Language;
  vibrationEnabled: boolean;
  volume: number;
  darkMode: boolean;
  user?: UserProfile;
}
