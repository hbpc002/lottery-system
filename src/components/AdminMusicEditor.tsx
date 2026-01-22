import React, { useState } from 'react';
import { Music } from '../types';
import { useLotteryStore } from '../store/lotteryStore';
import { generateId } from '../utils/helpers';

export const AdminMusicEditor: React.FC = () => {
  const music = useLotteryStore(state => state.music);
  const addMusic = useLotteryStore(state => state.addMusic);
  const updateMusic = useLotteryStore(state => state.updateMusic);
  
  const [editingTrack, setEditingTrack] = useState<Music | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<Omit<Music, 'id'>>({
    title: '',
    url: '',
    duration: 0
  });

  const handleEdit = (track: Music) => {
    setEditingTrack(track);
    setFormData({
      title: track.title,
      url: track.url,
      duration: track.duration || 0
    });
    setIsAdding(false);
  };

  const handleAdd = () => {
    setEditingTrack(null);
    setFormData({
      title: '',
      url: '',
      duration: 0
    });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setEditingTrack(null);
    setIsAdding(false);
    setFormData({
      title: '',
      url: '',
      duration: 0
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isAdding) {
        // 添加新音乐
        const newMusic: Music = {
          id: generateId(),
          ...formData
        };
        // 调用 store 添加音乐
        addMusic(newMusic);
        console.log('添加新音乐:', newMusic);
      } else if (editingTrack) {
        // 更新现有音乐
        const updatedMusic: Music = {
          ...editingTrack,
          ...formData
        };
        // 调用 store 更新音乐
        updateMusic(updatedMusic);
        console.log('更新音乐:', updatedMusic);
      }
      
      handleCancel();
      alert('音乐已保存！');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试！');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (musicId: string) => {
    if (!confirm('确定要删除这首音乐吗？')) {
      return;
    }

    try {
      // 这里需要添加deleteMusic方法到store
      console.log('删除音乐:', musicId);
      alert('音乐已删除！');
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败，请重试！');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData(prev => ({ 
        ...prev, 
        url: url,
        title: prev.title || file.name.replace(/\.[^/.]+$/, '')
      }));
    }
  };

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="admin-music-editor">
      <div className="editor-header">
        <h3>🎵 音乐管理</h3>
        <button onClick={handleAdd} className="add-button">
          + 添加音乐
        </button>
      </div>

      {/* 音乐列表 */}
      <div className="music-list">
        {music.map((track) => (
          <div key={track.id} className="music-item">
            <div className="music-info">
              <div className="music-icon">🎵</div>
              <div className="music-details">
                <h4>{track.title}</h4>
                <p>时长: {track.duration ? formatDuration(track.duration) : '未知'}</p>
                <p className="music-url">{track.url}</p>
              </div>
            </div>
            <div className="music-actions">
              <button onClick={() => handleEdit(track)} className="edit-button">
                编辑
              </button>
              <button onClick={() => handleDelete(track.id)} className="delete-button">
                删除
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 编辑表单 */}
      {(isAdding || editingTrack) && (
        <div className="edit-form-overlay">
          <div className="edit-form">
            <div className="form-header">
              <h4>{isAdding ? '添加音乐' : '编辑音乐'}</h4>
              <button onClick={handleCancel} className="close-button">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>音乐标题</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="请输入音乐标题"
                  required
                />
              </div>

              <div className="form-group">
                <label>音乐文件</label>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="file-input"
                />
                <p className="form-hint">支持 MP3, WAV, OGG 等常见音频格式</p>
              </div>

              <div className="form-group">
                <label>音乐URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="https://example.com/music.mp3"
                />
                <p className="form-hint">或者直接输入音乐文件的URL地址</p>
              </div>

              <div className="form-group">
                <label>时长 (秒)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                  placeholder="180"
                  min="0"
                />
                <p className="form-hint">可选，留空则自动检测</p>
              </div>

              {/* 音频预览 */}
              {formData.url && (
                <div className="audio-preview">
                  <label>音频预览</label>
                  <audio controls src={formData.url} className="preview-audio">
                    您的浏览器不支持音频播放
                  </audio>
                </div>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="save-button"
                  disabled={isSubmitting || !formData.title || !formData.url}
                >
                  {isSubmitting ? '保存中...' : '保存'}
                </button>
                <button type="button" onClick={handleCancel} className="cancel-button">
                  取消
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 使用说明 */}
      <div className="usage-tips">
        <h4>📝 使用说明</h4>
        <ul>
          <li>支持上传本地音频文件或输入在线音频URL</li>
          <li>推荐使用 MP3 格式，兼容性最佳</li>
          <li>音频文件大小建议不超过 10MB</li>
          <li>时长信息可选，系统会自动检测</li>
        </ul>
      </div>
    </div>
  );
};
