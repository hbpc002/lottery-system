import { Participant, Prize, Danmaku, Music, Theme } from '../types';

// 本地存储键名
export const STORAGE_KEYS = {
  PARTICIPANTS: 'lottery.participants',
  PRIZES: 'lottery.prizes',
  DANMAKUS: 'lottery.danmakus',
  MUSIC: 'lottery.music',
  THEME: 'lottery.theme',
  WINNERS: 'lottery.winners',
} as const;

// 存储工具类
export class StorageService {
  // 保存参与者
  static saveParticipants(participants: Participant[]): void {
    localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(participants));
  }

  // 获取参与者
  static getParticipants(): Participant[] {
    const data = localStorage.getItem(STORAGE_KEYS.PARTICIPANTS);
    return data ? JSON.parse(data) : [];
  }

  // 保存奖项
  static savePrizes(prizes: Prize[]): void {
    localStorage.setItem(STORAGE_KEYS.PRIZES, JSON.stringify(prizes));
  }

  // 获取奖项
  static getPrizes(): Prize[] {
    const data = localStorage.getItem(STORAGE_KEYS.PRIZES);
    return data ? JSON.parse(data) : this.getDefaultPrizes();
  }

  // 保存弹幕
  static saveDanmakus(danmakus: Danmaku[]): void {
    localStorage.setItem(STORAGE_KEYS.DANMAKUS, JSON.stringify(danmakus));
  }

  // 获取弹幕
  static getDanmakus(): Danmaku[] {
    const data = localStorage.getItem(STORAGE_KEYS.DANMAKUS);
    return data ? JSON.parse(data) : [];
  }

  // 保存音乐
  static saveMusic(music: Music[]): void {
    localStorage.setItem(STORAGE_KEYS.MUSIC, JSON.stringify(music));
  }

  // 获取音乐
  static getMusic(): Music[] {
    const data = localStorage.getItem(STORAGE_KEYS.MUSIC);
    return data ? JSON.parse(data) : this.getDefaultMusic();
  }

  // 保存主题
  static saveTheme(theme: Theme): void {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
  }

  // 获取主题
  static getTheme(): Theme {
    const data = localStorage.getItem(STORAGE_KEYS.THEME);
    return data ? JSON.parse(data) : this.getDefaultTheme();
  }

  // 保存中奖者
  static saveWinners(winners: Participant[]): void {
    localStorage.setItem(STORAGE_KEYS.WINNERS, JSON.stringify(winners));
  }

  // 获取中奖者
  static getWinners(): Participant[] {
    const data = localStorage.getItem(STORAGE_KEYS.WINNERS);
    return data ? JSON.parse(data) : [];
  }

  // 清空所有数据
  static clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  // 默认奖项数据
  private static getDefaultPrizes(): Prize[] {
    return [
      {
        id: 'prize1',
        name: '一等奖',
        coverUrl: '/images/prize1.jpg',
        totalQuantity: 1,
        perRoundWinCount: 1,
        description: 'iPhone 15 Pro'
      },
      {
        id: 'prize2',
        name: '二等奖',
        coverUrl: '/images/prize2.jpg',
        totalQuantity: 3,
        perRoundWinCount: 1,
        description: 'AirPods Pro'
      },
      {
        id: 'prize3',
        name: '三等奖',
        coverUrl: '/images/prize3.jpg',
        totalQuantity: 5,
        perRoundWinCount: 1,
        description: '小米手环'
      }
    ];
  }

  // 默认音乐数据
  private static getDefaultMusic(): Music[] {
    return [
      {
        id: 'music1',
        title: '欢乐春节',
        url: '/music/happy-spring-festival.mp3',
        duration: 180
      },
      {
        id: 'music2',
        title: '新年进行曲',
        url: '/music/new-year-march.mp3',
        duration: 210
      },
      {
        id: 'music3',
        title: '恭喜发财',
        url: '/music/gongxi.mp3',
        duration: 150
      }
    ];
  }

  // 默认主题
  private static getDefaultTheme(): Theme {
    return {
      backgroundColor: '#FF0000',
      primaryColor: '#FFD700',
      fontFamily: 'Arial, sans-serif'
    };
  }
}