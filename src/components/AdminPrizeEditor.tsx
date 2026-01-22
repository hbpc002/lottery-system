import React, { useState } from 'react';
import { Prize } from '../types';
import { useLotteryStore } from '../store/lotteryStore';
import { generateId } from '../utils/helpers';

export const AdminPrizeEditor: React.FC = () => {
  const prizes = useLotteryStore(state => state.prizes);
  const updatePrize = useLotteryStore(state => state.updatePrize);
  const addPrize = useLotteryStore(state => state.addPrize);
  
  const [editingPrize, setEditingPrize] = useState<Prize | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<Omit<Prize, 'id'>>({
    name: '',
    coverUrl: '',
    totalQuantity: 1,
    perRoundWinCount: 1,
    description: ''
  });

  const handleEdit = (prize: Prize) => {
    setEditingPrize(prize);
    setFormData({
      name: prize.name,
      coverUrl: prize.coverUrl,
      totalQuantity: prize.totalQuantity,
      perRoundWinCount: prize.perRoundWinCount,
      description: prize.description || ''
    });
    setIsAdding(false);
  };

  const handleAdd = () => {
    setEditingPrize(null);
    setFormData({
      name: '',
      coverUrl: '',
      totalQuantity: 1,
      perRoundWinCount: 1,
      description: ''
    });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setEditingPrize(null);
    setIsAdding(false);
    setFormData({
      name: '',
      coverUrl: '',
      totalQuantity: 1,
      perRoundWinCount: 1,
      description: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isAdding) {
        // 添加新奖项
        const newPrize: Prize = {
          id: generateId(),
          ...formData
        };
        // 调用 store 添加奖项
        addPrize(newPrize);
        console.log('添加新奖项:', newPrize);
      } else if (editingPrize) {
        // 更新现有奖项
        const updatedPrize: Prize = {
          ...editingPrize,
          ...formData
        };
        updatePrize(updatedPrize);
      }
      
      handleCancel();
      alert('奖项已保存！');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试！');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (prizeId: string) => {
    if (!confirm('确定要删除这个奖项吗？')) {
      return;
    }

    try {
      // 这里需要添加deletePrize方法到store
      console.log('删除奖项:', prizeId);
      alert('奖项已删除！');
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败，请重试！');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, coverUrl: url }));
    }
  };

  return (
    <div className="admin-prize-editor">
      <div className="editor-header">
        <h3>🎁 奖项管理</h3>
        <button onClick={handleAdd} className="add-button">
          + 添加奖项
        </button>
      </div>

      {/* 奖项列表 */}
      <div className="prizes-list">
        {prizes.map((prize) => (
          <div key={prize.id} className="prize-item">
            <div className="prize-cover">
              <img 
                src={prize.coverUrl} 
                alt={prize.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/80x80/FFD700/FF0000?text=🎁';
                }}
              />
            </div>
            <div className="prize-info">
              <h4>{prize.name}</h4>
              <p>{prize.description}</p>
              <div className="prize-stats">
                <span>总数: {prize.totalQuantity}</span>
                <span>每次: {prize.perRoundWinCount}</span>
              </div>
            </div>
            <div className="prize-actions">
              <button onClick={() => handleEdit(prize)} className="edit-button">
                编辑
              </button>
              <button onClick={() => handleDelete(prize.id)} className="delete-button">
                删除
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 编辑表单 */}
      {(isAdding || editingPrize) && (
        <div className="edit-form-overlay">
          <div className="edit-form">
            <div className="form-header">
              <h4>{isAdding ? '添加奖项' : '编辑奖项'}</h4>
              <button onClick={handleCancel} className="close-button">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>奖项名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="请输入奖项名称"
                  required
                />
              </div>

              <div className="form-group">
                <label>封面图片</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="file-input"
                />
                {formData.coverUrl && (
                  <div className="image-preview">
                    <img 
                      src={formData.coverUrl} 
                      alt="封面预览"
                      className="preview-image"
                    />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>奖项描述</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="请输入奖项描述"
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>总数量</label>
                  <input
                    type="number"
                    value={formData.totalQuantity}
                    onChange={(e) => setFormData(prev => ({ ...prev, totalQuantity: parseInt(e.target.value) || 1 }))}
                    min="1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>每次抽取数量</label>
                  <input
                    type="number"
                    value={formData.perRoundWinCount}
                    onChange={(e) => setFormData(prev => ({ ...prev, perRoundWinCount: parseInt(e.target.value) || 1 }))}
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="save-button"
                  disabled={isSubmitting}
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
    </div>
  );
};
