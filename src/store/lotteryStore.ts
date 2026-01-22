import { create } from 'zustand';
import { Participant, Prize, Danmaku, Music, Theme } from '../types';
import { StorageService } from '../utils/storage';
import { generateId, generateAvatarUrl, getCurrentTimestamp, randomChoice } from '../utils/helpers';

interface LotteryStore {
  // 状态
  participants: Participant[];
  prizes: Prize[];
  danmakus: Danmaku[];
  music: Music[];
  theme: Theme;
  winners: Participant[];
  currentPrizeId?: string;
  selectedMusicId?: string;
  isRunning: boolean;
  
  // 参与者相关
  addParticipant: (name: string) => void;
  removeParticipant: (id: string) => void;
  
  // 奖项相关
  setCurrentPrize: (prizeId: string) => void;
  updatePrize: (prize: Prize) => void;
  addPrize: (prize: Prize) => void;
  
  // 弹幕相关
  addDanmaku: (text: string, authorName?: string) => void;
  
  // 音乐相关
  setSelectedMusic: (musicId: string) => void;
  addMusic: (music: Music) => void;
  updateMusic: (music: Music) => void;
  
  // 抽奖相关
  startLottery: () => void;
  stopLottery: () => void;
  drawWinner: () => Participant | null;
  
  // 管理相关
  updateTheme: (theme: Theme) => void;
  resetData: () => void;
  
  // 初始化
  initialize: () => void;
}

export const useLotteryStore = create<LotteryStore>((set, get) => ({
  // 初始状态
  participants: [],
  prizes: [],
  danmakus: [],
  music: [],
  theme: {
    backgroundColor: '#FF0000',
    primaryColor: '#FFD700',
    fontFamily: 'Arial, sans-serif'
  },
  winners: [],
  currentPrizeId: undefined,
  selectedMusicId: undefined,
  isRunning: false,

  // 添加参与者
  addParticipant: (name: string) => {
    const participant: Participant = {
      id: generateId(),
      name: name.trim(),
      avatarUrl: generateAvatarUrl(name),
      joinedAt: getCurrentTimestamp(),
      hasWon: false
    };

    set((state) => {
      const newParticipants = [...state.participants, participant];
      StorageService.saveParticipants(newParticipants);
      return { participants: newParticipants };
    });
  },

  // 移除参与者
  removeParticipant: (id: string) => {
    set((state) => {
      const newParticipants = state.participants.filter(p => p.id !== id);
      StorageService.saveParticipants(newParticipants);
      return { participants: newParticipants };
    });
  },

  // 设置当前奖项
  setCurrentPrize: (prizeId: string) => {
    set({ currentPrizeId: prizeId });
  },

  // 更新奖项
  updatePrize: (prize: Prize) => {
    set((state) => {
      const newPrizes = state.prizes.map(p => p.id === prize.id ? prize : p);
      StorageService.savePrizes(newPrizes);
      return { prizes: newPrizes };
    });
  },

  // 新增奖项
  addPrize: (prize: Prize) => {
    set((state) => {
      const newPrizes = [...state.prizes, prize];
      StorageService.savePrizes(newPrizes);
      return { prizes: newPrizes };
    });
  },

  // 添加弹幕
  addDanmaku: (text: string, authorName?: string) => {
    const danmaku: Danmaku = {
      id: generateId(),
      text: text.trim(),
      authorName,
      timestamp: getCurrentTimestamp()
    };

    set((state) => {
      const newDanmakus = [...state.danmakus, danmaku];
      // 只保留最近100条弹幕
      const limitedDanmakus = newDanmakus.slice(-100);
      StorageService.saveDanmakus(limitedDanmakus);
      return { danmakus: limitedDanmakus };
    });
  },

  // 设置选中音乐
  setSelectedMusic: (musicId: string) => {
    set({ selectedMusicId: musicId });
  },

  // 新增音乐
  addMusic: (music: Music) => {
    set((state) => {
      const newMusic = [...state.music, music];
      StorageService.saveMusic(newMusic);
      return { music: newMusic };
    });
  },

  // 更新音乐
  updateMusic: (music: Music) => {
    set((state) => {
      const newMusic = state.music.map(m => m.id === music.id ? music : m);
      StorageService.saveMusic(newMusic);
      return { music: newMusic };
    });
  },

  // 开始抽奖
  startLottery: () => {
    set({ isRunning: true });
  },

  // 停止抽奖
  stopLottery: () => {
    set({ isRunning: false });
  },

  // 抽取中奖者
  drawWinner: () => {
    const state = get();
    const currentPrize = state.prizes.find(p => p.id === state.currentPrizeId);
    
    if (!currentPrize) {
      return null;
    }

    // 获取未中奖的参与者
    const eligibleParticipants = state.participants.filter(p => !p.hasWon);
    
    if (eligibleParticipants.length === 0) {
      return null;
    }

    // 随机选择中奖者
    const winner = randomChoice(eligibleParticipants);
    
    // 更新中奖者状态
    set((prevState) => {
      const updatedParticipants = prevState.participants.map(p => 
        p.id === winner.id ? { ...p, hasWon: true } : p
      );
      const updatedWinners = [...prevState.winners, winner];
      
      StorageService.saveParticipants(updatedParticipants);
      StorageService.saveWinners(updatedWinners);
      
      return {
        participants: updatedParticipants,
        winners: updatedWinners
      };
    });

    return winner;
  },

  // 更新主题
  updateTheme: (theme: Theme) => {
    set({ theme });
    StorageService.saveTheme(theme);
  },

  // 重置数据
  resetData: () => {
    StorageService.clearAll();
    set({
      participants: [],
      prizes: StorageService.getPrizes(),
      danmakus: [],
      music: StorageService.getMusic(),
      theme: StorageService.getTheme(),
      winners: [],
      currentPrizeId: undefined,
      selectedMusicId: undefined,
      isRunning: false
    });
  },

  // 初始化数据
  initialize: () => {
    const participants = StorageService.getParticipants();
    const prizes = StorageService.getPrizes();
    const danmakus = StorageService.getDanmakus();
    const music = StorageService.getMusic();
    const theme = StorageService.getTheme();
    const winners = StorageService.getWinners();

    set({
      participants,
      prizes,
      danmakus,
      music,
      theme,
      winners,
      currentPrizeId: prizes.length > 0 ? prizes[0].id : undefined,
      selectedMusicId: music.length > 0 ? music[0].id : undefined
    });
  }
}));
