import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Viewtrail from './components/Viewtrail'
import Addt from './components/Addt'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <Navbar />

  
        <Routes>
        <Route path='/' element={<Viewtrail />} />
        <Route path='/add' element={<Addt />} />
        </Routes>
    
    </>
  )
}

export default App
