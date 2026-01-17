import Home from './pages/home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './Component/Navbar'
import {  Route,Routes } from 'react-router-dom'
import './App.css'

function App() {
  

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path ='/' element={<Home/>}/>
        <Route path ='/about' element={<About/>}/>
        <Route path ='/contact' element={<Contact/>}/>
      </Routes>
 
      
    </div>
  )
}

export default App
