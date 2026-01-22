// 参与者
export interface Participant {
  id: string;
  name: string;
  avatarUrl: string;
  joinedAt: string;
  hasWon?: boolean;
}

// 奖项
export interface Prize {
  id: string;
  name: string;
  coverUrl: string;
  totalQuantity: number;
  perRoundWinCount: number;
  description?: string;
}

// 弹幕
export interface Danmaku {
  id: string;
  text: string;
  authorName?: string;
  timestamp: string;
}

// 音乐
export interface Music {
  id: string;
  title: string;
  url: string;
  duration?: number;
}

// 主题设置
export interface Theme {
  backgroundUrl?: string;
  backgroundColor?: string;
  primaryColor: string;
  fontFamily?: string;
}

// 抽奖状态
export interface LotteryState {
  participants: Participant[];
  prizes: Prize[];
  currentPrizeId?: string;
  isRunning: boolean;
  winners: Participant[];
  danmakus: Danmaku[];
  selectedMusicId?: string;
}