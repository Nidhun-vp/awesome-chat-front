import { useState } from 'react'
import Chat from './Chat'
import './App.css'
import React from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Chat/>
    </>
  )
}

export default App
