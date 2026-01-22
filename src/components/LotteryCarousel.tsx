import React, { useState, useEffect, useRef } from 'react';
import { Participant } from '../types';

interface LotteryCarouselProps {
  participants: Participant[];
  isRunning: boolean;
  onDraw?: () => void;
}

export const LotteryCarousel: React.FC<LotteryCarouselProps> = ({
  participants,
  isRunning,
  onDraw
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 获取可抽奖的参与者
  const eligibleParticipants = participants.filter(p => !p.hasWon);

  useEffect(() => {
    if (isRunning && eligibleParticipants.length > 0) {
      setIsSpinning(true);
      setSelectedParticipant(null);
      
      // 快速轮播
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          const nextIndex = (prev + 1) % eligibleParticipants.length;
          return nextIndex;
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsSpinning(false);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, eligibleParticipants.length]);

  // 键盘事件监听
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && isRunning) {
        e.preventDefault();
        handleDraw();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isRunning]);

  const handleDraw = () => {
    if (!isRunning || eligibleParticipants.length === 0) return;

    // 停止轮播
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // 随机选择中奖者
    const randomIndex = Math.floor(Math.random() * eligibleParticipants.length);
    const winner = eligibleParticipants[randomIndex];
    
    setSelectedParticipant(winner);
    setIsSpinning(false);
    
    // 调用父组件的抽奖函数
    onDraw?.();
  };

  const currentParticipant = eligibleParticipants[currentIndex] || null;

  return (
    <div className="lottery-carousel">
      <div className="carousel-stage">
        {eligibleParticipants.length === 0 ? (
          <div className="no-participants">
            <h3>暂无可抽奖的参与者</h3>
            <p>请先添加参与者或等待下一轮抽奖</p>
          </div>
        ) : (
          <>
            {/* 轮播显示 */}
            <div className={`participant-display ${isSpinning ? 'spinning' : ''} ${selectedParticipant ? 'selected' : ''}`}>
              {currentParticipant && !selectedParticipant && (
                <>
                  <div className="participant-avatar">
                    <img 
                      src={currentParticipant.avatarUrl} 
                      alt={currentParticipant.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentParticipant.name)}&background=FFD700&color=FF0000&size=200`;
                      }}
                    />
                  </div>
                  <div className="participant-info">
                    <h2>{currentParticipant.name}</h2>
                    <p>参与时间: {new Date(currentParticipant.joinedAt).toLocaleString('zh-CN')}</p>
                  </div>
                </>
              )}

              {/* 中奖者显示 */}
              {selectedParticipant && (
                <div className="winner-display">
                  <div className="winner-avatar">
                    <img 
                      src={selectedParticipant.avatarUrl} 
                      alt={selectedParticipant.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedParticipant.name)}&background=FFD700&color=FF0000&size=200`;
                      }}
                    />
                    <div className="winner-crown">👑</div>
                  </div>
                  <div className="winner-info">
                    <h1>🎉 恭喜中奖 🎉</h1>
                    <h2>{selectedParticipant.name}</h2>
                    <p>参与时间: {new Date(selectedParticipant.joinedAt).toLocaleString('zh-CN')}</p>
                  </div>
                </div>
              )}
            </div>

            {/* 控制提示 */}
            {!selectedParticipant && isRunning && (
              <div className="control-hint">
                <p>按 <kbd>空格键</kbd> 抽取中奖者</p>
                <button onClick={handleDraw} className="draw-button">
                  🎯 抽取中奖者
                </button>
              </div>
            )}

            {/* 参与者缩略图 */}
            <div className="participants-thumbnails">
              {eligibleParticipants.map((participant, index) => (
                <div 
                  key={participant.id}
                  className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                >
                  <img 
                    src={participant.avatarUrl} 
                    alt={participant.name}
                    title={participant.name}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};