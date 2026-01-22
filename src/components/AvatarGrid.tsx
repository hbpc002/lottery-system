import React from 'react';
import { Participant } from '../types';

interface AvatarGridProps {
  participants: Participant[];
  maxDisplay?: number;
}

export const AvatarGrid: React.FC<AvatarGridProps> = ({ 
  participants, 
  maxDisplay = 12 
}) => {
  const displayParticipants = participants.slice(0, maxDisplay);
  const remainingCount = Math.max(0, participants.length - maxDisplay);

  return (
    <div className="avatar-grid">
      <div className="grid-header">
        <h3>参与者 ({participants.length})</h3>
      </div>
      
      <div className="grid-container">
        {displayParticipants.map((participant) => (
          <div key={participant.id} className="avatar-card">
            <div className="avatar-image">
              <img 
                src={participant.avatarUrl} 
                alt={participant.name}
                onError={(e) => {
                  // 头像加载失败时的备用处理
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(participant.name)}&background=FFD700&color=FF0000`;
                }}
              />
            </div>
            <div className="avatar-name">
              {participant.name}
              {participant.hasWon && <span className="winner-badge">🏆</span>}
            </div>
          </div>
        ))}
        
        {remainingCount > 0 && (
          <div className="more-participants">
            <div className="more-count">+{remainingCount}</div>
            <div className="more-text">更多</div>
          </div>
        )}
      </div>
    </div>
  );
};