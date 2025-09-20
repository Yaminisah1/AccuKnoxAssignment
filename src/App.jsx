import React, { useState } from 'react'
import Dashboard from './components/Dashboard'
import AddWidgetModal from './components/AddWidgetModal'
import sampleConfig from '../dashboard.json'

export default function App() {
  const [showModal, setShowModal] = useState(false)
  const [config] = useState(sampleConfig)

  return (
    <div className="app">
      <header className="topbar">
        <div className="left">
          <div className="breadcrumbs">Home / <strong>Dashboard V2</strong></div>
        </div>

        <div className="center">
          <input className="search-input" placeholder="Search anything..." />
        </div>

        <div className="right">
          <button className="period">Last 2 days ▾</button>
          <button className="add-btn" onClick={() => setShowModal(true)}>+ Add Widget</button>
        </div>
      </header>

      <main>
        <h1 className="page-title">CNAPP Dashboard</h1>
        <Dashboard initialConfig={config} openAddModal={() => setShowModal(true)} />
      </main>

      {showModal && <AddWidgetModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
