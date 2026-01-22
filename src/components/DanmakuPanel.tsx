import React, { useState, useEffect, useRef } from 'react';
import { Danmaku } from '../types';
import { useLotteryStore } from '../store/lotteryStore';

interface DanmakuPanelProps {
  maxDisplay?: number;
  speed?: number;
}

export const DanmakuPanel: React.FC<DanmakuPanelProps> = ({ 
  maxDisplay = 10,
  speed = 5000
}) => {
  const [inputText, setInputText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const danmakus = useLotteryStore(state => state.danmakus);
  const addDanmaku = useLotteryStore(state => state.addDanmaku);
  const participants = useLotteryStore(state => state.participants);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputText.trim()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 随机选择一个参与者作为作者
      const randomParticipant = participants.length > 0 
        ? participants[Math.floor(Math.random() * participants.length)]
        : undefined;
      
      addDanmaku(inputText.trim(), randomParticipant?.name);
      setInputText('');
    } catch (error) {
      console.error('发送弹幕失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 自动滚动到底部
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [danmakus]);

  const displayDanmakus = danmakus.slice(-maxDisplay);

  return (
    <div className="danmaku-panel">
      <div className="danmaku-header">
        <h3>弹幕互动</h3>
      </div>
      
      <div className="danmaku-display" ref={containerRef}>
        {displayDanmakus.map((danmaku) => (
          <div key={danmaku.id} className="danmaku-item">
            {danmaku.authorName && (
              <span className="danmaku-author">{danmaku.authorName}:</span>
            )}
            <span className="danmaku-text">{danmaku.text}</span>
            <span className="danmaku-time">
              {new Date(danmaku.timestamp).toLocaleTimeString('zh-CN', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        ))}
        
        {displayDanmakus.length === 0 && (
          <div className="danmaku-empty">
            暂无弹幕，快来发送第一条弹幕吧！
          </div>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="danmaku-form">
        <div className="danmaku-input-group">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="发送弹幕..."
            className="danmaku-input"
            maxLength={50}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            className="danmaku-submit"
            disabled={isSubmitting || !inputText.trim()}
          >
            {isSubmitting ? '发送中...' : '发送'}
          </button>
        </div>
      </form>
    </div>
  );
};