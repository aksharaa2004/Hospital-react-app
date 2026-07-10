import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Register from './Compontents/Register'
import Search from './Compontents/Search'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Discharge from './Compontents/Discharge'
import View from './Compontents/View'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/Search' element={<Search/>}/>
      <Route path='/Discharge' element={<Discharge/>}/>
      <Route path='/View' element={<View/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
