import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminBackgroundEditor } from '../components/AdminBackgroundEditor';
import { AdminPrizeEditor } from '../components/AdminPrizeEditor';
import { AdminMusicEditor } from '../components/AdminMusicEditor';

export const AdminPanel: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>🎛️ 抽奖系统管理后台</h1>
        <div className="header-actions">
          <button 
            onClick={() => navigate('/participate')}
            className="nav-button"
          >
            返回参与页面
          </button>
        </div>
      </header>

      <div className="admin-content">
        <div className="admin-tabs">
          {/* 这里可以添加标签页切换功能 */}
          <div className="tab-content">
            <div className="tab-section">
              <AdminBackgroundEditor />
            </div>

            <div className="tab-section">
              <AdminPrizeEditor />
            </div>

            <div className="tab-section">
              <AdminMusicEditor />
            </div>
          </div>
        </div>
      </div>

      <footer className="admin-footer">
        <p>春节抽奖系统管理后台 v1.0</p>
      </footer>
    </div>
  );
};