import React, { useState, useRef, useEffect } from 'react';
import { Music } from '../types';
import { useLotteryStore } from '../store/lotteryStore';

interface MusicPickerProps {
  className?: string;
}

export const MusicPicker: React.FC<MusicPickerProps> = ({ className }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const music = useLotteryStore(state => state.music);
  const selectedMusicId = useLotteryStore(state => state.selectedMusicId);
  const setSelectedMusic = useLotteryStore(state => state.setSelectedMusic);

  const currentMusic = music.find(m => m.id === selectedMusicId);

  // 播放/暂停
  const togglePlay = () => {
    if (!audioRef.current || !currentMusic) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // 切换音乐
  const handleMusicChange = (musicId: string) => {
    setSelectedMusic(musicId);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // 音量控制
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  // 进度控制
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // 上一曲
  const playPrevious = () => {
    const currentIndex = music.findIndex(m => m.id === selectedMusicId);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : music.length - 1;
    const previousMusic = music[previousIndex];
    if (previousMusic) {
      handleMusicChange(previousMusic.id);
    }
  };

  // 下一曲
  const playNext = () => {
    const currentIndex = music.findIndex(m => m.id === selectedMusicId);
    const nextIndex = currentIndex < music.length - 1 ? currentIndex + 1 : 0;
    const nextMusic = music[nextIndex];
    if (nextMusic) {
      handleMusicChange(nextMusic.id);
    }
  };

  // 音频事件监听
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      // 自动播放下一曲
      playNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentMusic]);

  // 格式化时间
  const formatTime = (time: number): string => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`music-picker ${className || ''}`}>
      <div className="music-header">
        <h3>🎵 背景音乐</h3>
      </div>

      {/* 音频元素 */}
      {currentMusic && (
        <audio
          ref={audioRef}
          src={currentMusic.url}
          preload="metadata"
        />
      )}

      {/* 音乐选择器 */}
      <div className="music-selector">
        <select
          value={selectedMusicId || ''}
          onChange={(e) => handleMusicChange(e.target.value)}
          className="music-select"
        >
          {music.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      {/* 播放控制 */}
      <div className="music-controls">
        <div className="control-buttons">
          <button onClick={playPrevious} className="control-button">
            ⏮️
          </button>
          <button onClick={togglePlay} className="control-button play-button">
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button onClick={playNext} className="control-button">
            ⏭️
          </button>
        </div>

        {/* 进度条 */}
        <div className="progress-container">
          <span className="time">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="progress-bar"
          />
          <span className="time">{formatTime(duration)}</span>
        </div>

        {/* 音量控制 */}
        <div className="volume-container">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-bar"
          />
        </div>
      </div>

      {/* 当前播放信息 */}
      {currentMusic && (
        <div className="now-playing">
          <span className="playing-indicator">♪</span>
          <span className="playing-title">{currentMusic.title}</span>
        </div>
      )}
    </div>
  );
};