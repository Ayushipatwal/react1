import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
        <h2>HALADIE</h2>
        {/* AGAR HUME REFRESH KRNA REFREHNSS CHAIYE BUT NHI DEKHE TOH HUMNE LINK TAG LA USE KRNA PADTA H INSTEAD OF A TAG */}
        <div>
            <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        </div>
    </div>
  )
}

export default Navbar