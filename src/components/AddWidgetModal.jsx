import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addWidget } from '../store'

function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = (Math.random() * 16) | 0, v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export default function AddWidgetModal({ onClose }) {
  const categories = useSelector(s => s.dashboard.categories)
  const dispatch = useDispatch()
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState(categories[0]?.id || '')
  const [checked, setChecked] = useState({})

  function confirm() {
    // add checked widgets to their respective category
    Object.keys(checked).forEach(key => {
      const [catId, widgetId] = key.split('::')
      if (checked[key]) {
        const widgetTemplate = categories.find(c => c.id === catId)?.widgets.find(w => w.id === widgetId)
        if (widgetTemplate) {
          const widget = {
            id: uuidv4(),
            title: widgetTemplate.title,
            content: widgetTemplate.content,
            enabled: true
          }
          dispatch(addWidget({ categoryId: catId, widget }))
        }
      }
    })
    onClose()
  }

  const tabWidgets = categories.find(c => c.id === activeTab)?.widgets || []
  const filtered = tabWidgets.filter(w => w.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Widget</h3>
          <button onClick={onClose} style={{background:'transparent',border:'none',color:'#fff',fontSize:18}}>✕</button>
        </div>
        <div style={{display:'flex',gap:10,padding:'10px 18px',borderBottom:'1px solid #eef2ff'}}>
          {categories.map(c => (
            <button key={c.id} onClick={() => setActiveTab(c.id)} style={{padding:8,borderRadius:8,border: activeTab===c.id ? '1px solid #dfe8ff':'1px solid transparent',background: activeTab===c.id? '#fff':'transparent',cursor:'pointer'}}>{c.title}</button>
          ))}
        </div>
        <div className="modal-body">
          <input placeholder="Search widgets..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="templates">
            {filtered.map(t => (
              <label key={t.id} className="template-row">
                <input type="checkbox" checked={!!checked[activeTab + '::' + t.id]} onChange={e => setChecked(prev => ({ ...prev, [activeTab + '::' + t.id]: e.target.checked }))} />
                <div style={{marginLeft:10}}>
                  <div style={{fontWeight:600}}>{t.title}</div>
                  <div style={{fontSize:12,color:'#6b7280'}}>{t.content}</div>
                </div>
              </label>
            ))}
            {filtered.length === 0 && <div style={{padding:12,color:'#6b7280'}}>No widgets found</div>}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={confirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}
