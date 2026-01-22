import React from 'react';
import { Prize } from '../types';

interface PrizeBadgeProps {
  prize: Prize | null;
  winnerCount?: number;
}

export const PrizeBadge: React.FC<PrizeBadgeProps> = ({ 
  prize, 
  winnerCount = 0 
}) => {
  if (!prize) {
    return (
      <div className="prize-badge empty">
        <h3>未选择奖项</h3>
        <p>请先选择要抽取的奖项</p>
      </div>
    );
  }

  const remainingCount = prize.totalQuantity - winnerCount;
  const progressPercentage = (winnerCount / prize.totalQuantity) * 100;

  return (
    <div className="prize-badge">
      <div className="prize-header">
        <h2>{prize.name}</h2>
        <div className="prize-cover">
          <img 
            src={prize.coverUrl} 
            alt={prize.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100x100/FFD700/FF0000?text=🎁';
            }}
          />
        </div>
      </div>

      <div className="prize-info">
        <p className="prize-description">{prize.description}</p>
        
        <div className="prize-stats">
          <div className="stats-row">
            <span>总数量:</span>
            <span>{prize.totalQuantity}</span>
          </div>
          <div className="stats-row">
            <span>已抽取:</span>
            <span>{winnerCount}</span>
          </div>
          <div className="stats-row">
            <span>剩余:</span>
            <span className={remainingCount <= 0 ? 'exhausted' : 'available'}>
              {remainingCount}
            </span>
          </div>
        </div>

        {/* 进度条 */}
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="progress-text">
            {winnerCount}/{prize.totalQuantity}
          </span>
        </div>

        {/* 状态提示 */}
        {remainingCount <= 0 && (
          <div className="status-message exhausted">
            🎊 该奖项已全部抽完！
          </div>
        )}
        {remainingCount > 0 && remainingCount <= prize.perRoundWinCount && (
          <div className="status-message warning">
            ⚠️ 该奖项即将抽完！
          </div>
        )}
      </div>
    </div>
  );
};