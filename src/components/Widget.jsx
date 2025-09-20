// src/components/Widget.jsx
import React from 'react'
import { useDispatch } from 'react-redux'
import { removeWidget, toggleWidget } from '../store'
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis,
} from 'recharts'

const COLORS = {
  connected: '#2563eb',
  notConnected: '#dbeafe',
  passed: '#16a34a',
  failed: '#dc2626',
  warning: '#facc15',
  notAvailable: '#9ca3af',
  critical: '#991b1b',
  high: '#dc2626',
  medium: '#f97316',
  low: '#fbbf24',
  info: '#9ca3af',
}

function Donut({ data, colors, total, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ width: 140, height: 140, position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={44}
              outerRadius={70}
              startAngle={90}
              endAngle={450}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column'
        }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{total}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>{label}</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {data.map((d, i) => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              width: 12, height: 12, background: colors[i % colors.length],
              display: 'inline-block', borderRadius: 2
            }} />
            <span>{d.name} ({d.value})</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StackedBar({ segments, label }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0)
  const data = [{ ...segments.reduce((acc, seg, i) => ({ ...acc, ['k' + i]: seg.value }), {}) }]
  return (
    <div style={{ width: '100%' }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{total} {label}</div>
      <ResponsiveContainer width="100%" height={36}>
        <BarChart data={data} layout="vertical">
          <XAxis type="number" hide domain={[0, total]} />
          {segments.map((seg, i) => (
            <Bar key={seg.name} dataKey={'k' + i} stackId="a">
              <Cell fill={seg.color} />
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
        {segments.map(s => (
          <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 12, height: 12, background: s.color, borderRadius: 2 }} />
            <span>{s.name} ({s.value})</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Widget({ widget, categoryId }) {
  const dispatch = useDispatch()
  const lower = widget.title.toLowerCase()

  let body = <div>{widget.content}</div>

  if (lower.includes('cloud accounts')) {
    body = <Donut
      total={2}
      label="Total"
      data={[
        { name: 'Connected', value: 2 },
        { name: 'Not Connected', value: 2 }
      ]}
      colors={[COLORS.connected, COLORS.notConnected]}
    />
  }

  if (lower.includes('risk assessment')) {
    body = <Donut
      total={9659}
      label="Total"
      data={[
        { name: 'Failed', value: 1689 },
        { name: 'Warning', value: 681 },
        { name: 'Not available', value: 36 },
        { name: 'Passed', value: 7253 },
      ]}
      colors={[COLORS.failed, COLORS.warning, COLORS.notAvailable, COLORS.passed]}
    />
  }

  if (lower.includes('image risk')) {
    body = <StackedBar
      label="Total Vulnerabilities"
      segments={[
        { name: 'Critical', value: 9, color: COLORS.critical },
        { name: 'High', value: 150, color: COLORS.high },
        { name: 'Medium', value: 400, color: COLORS.medium },
        { name: 'Low', value: 700, color: COLORS.low },
        { name: 'Info', value: 211, color: COLORS.info },
      ]}
    />
  }

  if (lower.includes('image security')) {
    body = <StackedBar
      label="Total Images"
      segments={[
        { name: 'Critical', value: 2, color: COLORS.critical },
        { name: 'High', value: 2, color: COLORS.high },
        { name: 'Medium', value: 1, color: COLORS.medium },
        { name: 'Low', value: 3, color: COLORS.low },
      ]}
    />
  }

  return (
    <div className="widget">
      <div className="widget-head">
        <strong>{widget.title}</strong>
        <div>
          <button className="icon-btn" onClick={() =>
            dispatch(toggleWidget({ categoryId, widgetId: widget.id, enabled: !widget.enabled }))
          }>
            {widget.enabled ? 'Disable' : 'Enable'}
          </button>
          <button className="icon-btn remove" onClick={() =>
            dispatch(removeWidget({ categoryId, widgetId: widget.id }))
          }>✕</button>
        </div>
      </div>
      <div className="widget-body" style={{ justifyContent: 'flex-start' }}>
        {body}
      </div>
    </div>
  )
}
