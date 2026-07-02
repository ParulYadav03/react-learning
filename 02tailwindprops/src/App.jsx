import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <h1 className="text-3xl font-bold text-blue-500">hello</h1>

   <Card username= "Parul" Designation="Full stack engineer" btntext='visit me'/>
   <Card username= "Hitesh" Designation="Software enginer"/>
   </>
  )
}

export default App
