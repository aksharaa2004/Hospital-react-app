import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Register from './Compontents/Register'
import Search from './Compontents/Search'
import Delete from './Compontents/Discharge'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Register/>
     <Search/>
     {/* <Delete/> */}
    </>
  )
}

export default App
