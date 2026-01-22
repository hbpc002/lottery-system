import React from 'react';
import { Participant } from '../types';

interface WinDisplayProps {
  winners: Participant[];
  currentPrize: any;
  isVisible: boolean;
}

export const WinDisplay: React.FC<WinDisplayProps> = ({
  winners,
  currentPrize,
  isVisible
}) => {
  if (!isVisible || winners.length === 0) {
    return null;
  }

  const latestWinner = winners[winners.length - 1];

  return (
    <div className="win-display">
      <div className="win-content">
        <div className="win-header">
          <h1>🎉 中奖结果 🎉</h1>
        </div>

        <div className="winner-details">
          <div className="winner-avatar">
            <img 
              src={latestWinner.avatarUrl} 
              alt={latestWinner.name}
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(latestWinner.name)}&background=FFD700&color=FF0000&size=150`;
              }}
            />
            <div className="winner-badge">🏆</div>
          </div>
          
          <div className="winner-info">
            <h2>{latestWinner.name}</h2>
            <p>恭喜获得: {currentPrize?.name || '神秘大奖'}</p>
            {currentPrize?.description && (
              <p className="prize-desc">{currentPrize.description}</p>
            )}
            <p className="win-time">
              中奖时间: {new Date().toLocaleString('zh-CN')}
            </p>
          </div>
        </div>

        {/* 历史中奖者 */}
        {winners.length > 1 && (
          <div className="winners-history">
            <h3>🎊 历史中奖者</h3>
            <div className="history-list">
              {winners.slice(0, -1).reverse().slice(0, 5).map((winner, index) => (
                <div key={winner.id} className="history-item">
                  <span className="history-index">#{winners.length - index}</span>
                  <img 
                    src={winner.avatarUrl} 
                    alt={winner.name}
                    className="history-avatar"
                  />
                  <span className="history-name">{winner.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="win-actions">
          <button 
            onClick={() => window.location.reload()}
            className="continue-button"
          >
            继续抽奖
          </button>
        </div>
      </div>
    </div>
  );
};