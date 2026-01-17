import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
        <div className='flex justify-between  bg-cyan-900 px-8 py-4' >

      <h2 className='text-xl font-bold' >Haladie</h2>
      <div className='flex gap-10'>
      {/* <a className ='text-lg font-bold'href="/">Home</a>
      <a className ='text-lg font-bold'href="/about">About</a>
      <a className ='text-lg font-bold'href="/product">Product</a> */}
     <Link className ='text-lg font-bold' to='/' > Home</Link>
     <Link className ='text-lg font-bold' to='/about' > About</Link>
     <Link className ='text-lg font-bold' to='/product' > Product</Link>
     <Link className ='text-lg font-bold' to='/courses' > Courses</Link>
    
      </div>
    </div>
  )
}

export default Navbar