import React from 'react'
import {Link ,Outlet}from 'react-router-dom'

const Product = () => {
  return (
    <div>
       <div className='flex justify-center gap-10 py-4'>
        {/*  use FOR NESTEDD ROUTES  */}
        <Link className='text-xl font-semi-bold' to='/product/men'>Men</Link>
        <Link className='text-xl font-semi-bold' to='/product/women'>Women</Link>
        <Link className='text-xl font-semi-bold' to='/product/kids'>Kids</Link>
       </div>
       <Outlet/>
    </div>
  )
}

export default Product