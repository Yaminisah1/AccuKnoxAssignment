import { configureStore, createSlice } from '@reduxjs/toolkit'
import dashboardConfig from '../dashboard.json'

const initialState = {
  categories: dashboardConfig.categories
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addWidget(state, action) {
      const { categoryId, widget } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.widgets.push(widget)
      }
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (cat) {
        cat.widgets = cat.widgets.filter(w => w.id !== widgetId)
      }
    },
    toggleWidget(state, action) {
      const { categoryId, widgetId, enabled } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (cat) {
        const w = cat.widgets.find(x => x.id === widgetId)
        if (w) w.enabled = enabled
      }
    }
  }
})

export const { addWidget, removeWidget, toggleWidget } = dashboardSlice.actions

const store = configureStore({
  reducer: {
    dashboard: dashboardSlice.reducer
  }
})

export default store
