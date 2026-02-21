import React from 'react'
import AddMarks from './AddMarks'
import MarkList from './MarkList'

export default function App() {
  return (
    <div className='app-container'>
      <h1>Welcome to KL University Marks Portal</h1>
      <AddMarks/>
      <MarkList/>
    </div>
  )
}