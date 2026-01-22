import React, { useState } from 'react';
import { Theme } from '../types';
import { useLotteryStore } from '../store/lotteryStore';

export const AdminBackgroundEditor: React.FC = () => {
  const theme = useLotteryStore(state => state.theme);
  const updateTheme = useLotteryStore(state => state.updateTheme);
  
  const [formData, setFormData] = useState<Theme>(theme);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof Theme, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 这里应该上传到服务器，现在先使用本地URL
      const url = URL.createObjectURL(file);
      handleInputChange('backgroundUrl', url);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      updateTheme(formData);
      alert('背景设置已保存！');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试！');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    const defaultTheme: Theme = {
      backgroundColor: '#FF0000',
      primaryColor: '#FFD700',
      fontFamily: 'Arial, sans-serif'
    };
    setFormData(defaultTheme);
  };

  return (
    <div className="admin-background-editor">
      <div className="editor-header">
        <h3>🎨 背景设置</h3>
      </div>

      <form onSubmit={handleSubmit} className="background-form">
        <div className="form-group">
          <label>背景图片</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
          {formData.backgroundUrl && (
            <div className="image-preview">
              <img 
                src={formData.backgroundUrl} 
                alt="背景预览"
                className="preview-image"
              />
            </div>
          )}
        </div>

        <div className="form-group">
          <label>背景颜色</label>
          <div className="color-input-group">
            <input
              type="color"
              value={formData.backgroundColor || '#FF0000'}
              onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
              className="color-picker"
            />
            <input
              type="text"
              value={formData.backgroundColor || ''}
              onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
              placeholder="#FF0000"
              className="color-text"
            />
          </div>
        </div>

        <div className="form-group">
          <label>主题颜色</label>
          <div className="color-input-group">
            <input
              type="color"
              value={formData.primaryColor || '#FFD700'}
              onChange={(e) => handleInputChange('primaryColor', e.target.value)}
              className="color-picker"
            />
            <input
              type="text"
              value={formData.primaryColor || ''}
              onChange={(e) => handleInputChange('primaryColor', e.target.value)}
              placeholder="#FFD700"
              className="color-text"
            />
          </div>
        </div>

        <div className="form-group">
          <label>字体</label>
          <select
            value={formData.fontFamily || 'Arial, sans-serif'}
            onChange={(e) => handleInputChange('fontFamily', e.target.value)}
            className="font-select"
          >
            <option value="Arial, sans-serif">Arial</option>
            <option value="'Microsoft YaHei', sans-serif">微软雅黑</option>
            <option value="'PingFang SC', sans-serif">苹方</option>
            <option value="'Noto Sans SC', sans-serif">思源黑体</option>
            <option value="Georgia, serif">Georgia</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="save-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? '保存中...' : '保存设置'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="reset-button"
          >
            重置默认
          </button>
        </div>
      </form>

      {/* 预览区域 */}
      <div className="preview-section">
        <h4>预览效果</h4>
        <div 
          className="theme-preview"
          style={{
            backgroundColor: formData.backgroundColor,
            color: formData.primaryColor,
            fontFamily: formData.fontFamily
          }}
        >
          <div className="preview-content">
            <h2>春节抽奖系统</h2>
            <p>这是一个预览效果</p>
            <button style={{ backgroundColor: formData.primaryColor }}>
              示例按钮
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};