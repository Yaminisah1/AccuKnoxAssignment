import React from 'react'
import Widget from './Widget'

export default function Category({ widget, categoryId }) {
  return (
    <Widget widget={widget} categoryId={categoryId} />
  )
}
