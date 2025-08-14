import { useState } from 'react'
import './App.css'
import Datatable from './program/Datatable'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
      <Datatable/>
    </>
  )
}

export default App
