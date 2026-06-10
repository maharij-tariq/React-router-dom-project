import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div  className='flex justify-between p-5 bg-blue-200'>
        <h1 className='text-4xl ml-5 font-medium'>Logo</h1>
        <nav className='flex gap-15 text-2xl font-medium mr-10 '>
            <Link className="px-4 py-2 outline-none rounded-3xl hover:text-blue-600 transition duration-300" to='/' >home</Link>
            <Link className="px-4 py-2 outline-none rounded-3xl hover:text-blue-600 transition duration-300"to='/about'>About</Link>
            <Link className="px-4 py-2  outline-none rounded-3xl  hover:text-blue-600 transition duration-300" to ='/address'>Address</Link>
            <Link className="px-4 py-2  outline-none rounded-3xl  hover:text-blue-600 transition duration-300" to = '/contact' >Contact</Link>
      
        </nav>
    </div>
  )
}

export default Navbar;
