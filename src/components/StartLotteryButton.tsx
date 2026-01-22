import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLotteryStore } from '../store/lotteryStore';

interface StartLotteryButtonProps {
  className?: string;
}

export const StartLotteryButton: React.FC<StartLotteryButtonProps> = ({ 
  className 
}) => {
  const navigate = useNavigate();
  const participants = useLotteryStore(state => state.participants);
  const currentPrizeId = useLotteryStore(state => state.currentPrizeId);
  const prizes = useLotteryStore(state => state.prizes);

  const handleClick = () => {
    if (participants.length === 0) {
      alert('暂无参与者，请先添加参与者！');
      return;
    }

    if (!currentPrizeId) {
      alert('请先选择要抽取的奖项！');
      return;
    }

    const currentPrize = prizes.find(p => p.id === currentPrizeId);
    if (currentPrize) {
      const eligibleCount = participants.filter(p => !p.hasWon).length;
      if (eligibleCount === 0) {
        alert('所有参与者都已中奖，无法继续抽奖！');
        return;
      }
    }

    navigate('/lottery');
  };

  const currentPrize = prizes.find(p => p.id === currentPrizeId);
  const eligibleCount = participants.filter(p => !p.hasWon).length;

  return (
    <div className={`start-lottery-container ${className || ''}`}>
      <div className="lottery-info">
        {currentPrize && (
          <div className="current-prize">
            <span className="prize-name">当前奖项: {currentPrize.name}</span>
            <span className="prize-desc">{currentPrize.description}</span>
          </div>
        )}
        <div className="participant-count">
          参与人数: {participants.length} (可抽奖: {eligibleCount})
        </div>
      </div>

      <button 
        onClick={handleClick}
        className="start-lottery-button"
        disabled={participants.length === 0 || !currentPrizeId || eligibleCount === 0}
      >
        🎰 开始抽奖
      </button>
    </div>
  );
};