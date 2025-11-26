export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  color: string;
  systemInstruction: string;
}

export interface UserStats {
  xp: number;
  level: number;
  hearts: number;
  streak: number;
}

export type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';
