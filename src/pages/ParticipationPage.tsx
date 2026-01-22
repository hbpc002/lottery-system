import React, { useEffect } from 'react';
import { useLotteryStore } from '../store/lotteryStore';
import { QrPanel } from '../components/QrPanel';
import { NameInput } from '../components/NameInput';
import { AvatarGrid } from '../components/AvatarGrid';
import { DanmakuPanel } from '../components/DanmakuPanel';
import { MusicPicker } from '../components/MusicPicker';
import { StartLotteryButton } from '../components/StartLotteryButton';

export const ParticipationPage: React.FC = () => {
  const initialize = useLotteryStore(state => state.initialize);
  const prizes = useLotteryStore(state => state.prizes);
  const setCurrentPrize = useLotteryStore(state => state.setCurrentPrize);

  useEffect(() => {
    initialize();
    // 设置默认奖项
    if (prizes.length > 0) {
      setCurrentPrize(prizes[0].id);
    }
  }, [initialize, prizes.length, setCurrentPrize]);

  const handleParticipantSubmitted = (name: string) => {
    // 可以在这里添加提交成功的反馈
    console.log(`参与者 ${name} 已成功加入`);
  };

  return (
    <div className="participation-page">
      <header className="page-header">
        <h1>🎊 春节抽奖系统 🎊</h1>
        <p>扫码参与，赢取新春大奖！</p>
      </header>

      <div className="page-content">
        <div className="left-section">
          {/* 二维码区域 */}
          <QrPanel />

          {/* 姓名输入 */}
          <NameInput onSubmitted={handleParticipantSubmitted} />

          {/* 开始抽奖按钮 */}
          <StartLotteryButton />
        </div>

        <div className="right-section">
          {/* 参与者头像网格 */}
          <AvatarGrid participants={useLotteryStore(state => state.participants)} />

          {/* 弹幕互动 */}
          <DanmakuPanel />
        </div>
      </div>

      {/* 音乐播放器 */}
      <div className="bottom-section">
        <MusicPicker />
      </div>
    </div>
  );
};