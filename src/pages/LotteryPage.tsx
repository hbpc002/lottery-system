import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLotteryStore } from '../store/lotteryStore';
import { LotteryCarousel } from '../components/LotteryCarousel';
import { PrizeBadge } from '../components/PrizeBadge';
import { DanmakuPanel } from '../components/DanmakuPanel';
import { WinDisplay } from '../components/WinDisplay';

export const LotteryPage: React.FC = () => {
  const navigate = useNavigate();
  const [showWinDisplay, setShowWinDisplay] = useState(false);
  
  const participants = useLotteryStore(state => state.participants);
  const prizes = useLotteryStore(state => state.prizes);
  const winners = useLotteryStore(state => state.winners);
  const currentPrizeId = useLotteryStore(state => state.currentPrizeId);
  const isRunning = useLotteryStore(state => state.isRunning);
  const startLottery = useLotteryStore(state => state.startLottery);
  const stopLottery = useLotteryStore(state => state.stopLottery);
  const drawWinner = useLotteryStore(state => state.drawWinner);

  const currentPrize = prizes.find(p => p.id === currentPrizeId);
  const eligibleParticipants = participants.filter(p => !p.hasWon);
  const prizeWinners = winners.filter(w => {
    // 这里应该根据实际的中奖记录来过滤，暂时简化处理
    return true;
  });

  useEffect(() => {
    // 开始抽奖
    if (eligibleParticipants.length > 0 && currentPrize) {
      startLottery();
    }
  }, []);

  const handleDraw = () => {
    const winner = drawWinner();
    if (winner) {
      stopLottery();
      setShowWinDisplay(true);
      
      // 播放中奖音效（这里可以添加音频播放逻辑）
      console.log(`🎉 ${winner.name} 中奖了！`);
    }
  };

  const handleContinue = () => {
    setShowWinDisplay(false);
    navigate('/participate');
  };

  if (eligibleParticipants.length === 0) {
    return (
      <div className="lottery-page empty">
        <div className="empty-message">
          <h2>🎊 抽奖结束 🎊</h2>
          <p>所有参与者都已中奖！</p>
          <button onClick={() => navigate('/participate')} className="back-button">
            返回参与页面
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lottery-page">
      <header className="lottery-header">
        <h1>🎰 抽奖进行中 🎰</h1>
        <div className="header-info">
          <span>参与人数: {participants.length}</span>
          <span>可抽奖: {eligibleParticipants.length}</span>
        </div>
      </header>

      <div className="lottery-content">
        <div className="main-stage">
          {/* 抽奖轮播 */}
          <LotteryCarousel
            participants={participants}
            isRunning={isRunning}
            onDraw={handleDraw}
          />
        </div>

        <div className="side-panel">
          {/* 奖项信息 */}
          <PrizeBadge 
            prize={currentPrize || null} 
            winnerCount={prizeWinners.length}
          />

          {/* 弹幕显示 */}
          <div className="danmaku-section">
            <DanmakuPanel maxDisplay={5} />
          </div>
        </div>
      </div>

      {/* 中奖结果显示 */}
      <WinDisplay
        winners={winners}
        currentPrize={currentPrize}
        isVisible={showWinDisplay}
      />

      {/* 控制按钮 */}
      <div className="lottery-controls">
        <button 
          onClick={() => navigate('/participate')}
          className="control-button back"
        >
          返回参与页
        </button>
        
        {isRunning && (
          <button 
            onClick={() => {
              stopLottery();
              navigate('/participate');
            }}
            className="control-button stop"
          >
            停止抽奖
          </button>
        )}
      </div>
    </div>
  );
};