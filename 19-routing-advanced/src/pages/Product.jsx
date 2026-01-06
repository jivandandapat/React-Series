import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <div className='flex justify-center gap-10 py-4'>
        <Link className='text-lg font-medium' to='/product/men'>Men</Link>
        <Link className='text-lg font-medium' to='/product/women'>Women</Link>
        <Link className='text-lg font-medium' to='/product/kid'>Kids</Link>
      </div>

        <Outlet/>
    </div>
  )
}

export default Product