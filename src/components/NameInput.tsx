import React, { useState } from 'react';
import { useLotteryStore } from '../store/lotteryStore';

interface NameInputProps {
  onSubmitted?: (name: string) => void;
}

export const NameInput: React.FC<NameInputProps> = ({ onSubmitted }) => {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addParticipant = useLotteryStore(state => state.addParticipant);
  const participants = useLotteryStore(state => state.participants);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('请输入您的姓名');
      return;
    }

    // 检查是否已存在同名参与者
    if (participants.some(p => p.name === name.trim())) {
      alert('该姓名已存在，请使用其他姓名');
      return;
    }

    setIsSubmitting(true);
    
    try {
      addParticipant(name.trim());
      setName('');
      onSubmitted?.(name.trim());
    } catch (error) {
      console.error('添加参与者失败:', error);
      alert('添加失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="name-input">
      <form onSubmit={handleSubmit} className="name-form">
        <div className="input-group">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="请输入您的姓名"
            className="name-input-field"
            maxLength={20}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting || !name.trim()}
          >
            {isSubmitting ? '提交中...' : '参与抽奖'}
          </button>
        </div>
      </form>
    </div>
  );
};