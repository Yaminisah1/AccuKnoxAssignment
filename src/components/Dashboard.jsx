import React from 'react'
import { useSelector } from 'react-redux'
import Category from './Category'

export default function Dashboard({ initialConfig, openAddModal }) {
  const categories = useSelector(state => state.dashboard.categories)

  return (
    <div className="dashboard">
      {categories.map(cat => (
        <div key={cat.id} className="category-row">
          <div className="category-header">
            <h2>{cat.title}</h2>
            <div>
              <button className="add-widget-small" onClick={openAddModal}>+ Add Widget</button>
            </div>
          </div>
          <div className="widgets-grid">
            {cat.widgets.map(widget => (
              <Category key={widget.id} categoryId={cat.id} widget={widget} />
            ))}
            <div className="widget empty" onClick={openAddModal}>+ Add Widget</div>
          </div>
        </div>
      ))}
    </div>
  )
}
