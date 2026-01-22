import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ParticipationPage } from './pages/ParticipationPage'
import { LotteryPage } from './pages/LotteryPage'
import { AdminPanel } from './pages/AdminPanel'
import './styles/participation.css'

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/participate" element={<ParticipationPage />} />
        <Route path="/lottery" element={<LotteryPage />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="*" element={<Navigate to="/participate" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
