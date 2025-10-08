import React from 'react'
import { NavLink } from 'react-router-dom'
import {FaBars, FaTimes} from 'react-icons/fa'
import { useState } from 'react'
import logo from '../assets/Tavel.webp';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

  return (
      <nav className='fixed m-4 top-0 right-0 left-0 shadow-lg z-50 bg-white'>
         <div className='container px-9 flex justify-between items-center h-16'>
                <div className="flex items-center space-x-2">
      <img src={logo} alt="logo" height="60%" width="50px" />
      <h3 className='text-2xl font-bold'>Air Travel</h3>
        </div>
         
           <div className='hidden md:flex space-x-4 text-sm font-bold items-center'>
            <NavLink to='/' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Home</NavLink>
            <NavLink to='/gallery' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Gallery</NavLink>
            <NavLink to='/contact' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Contact</NavLink>
            <NavLink to='/about' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>About</NavLink>
            <NavLink to='/login'> <button className='py-2 px-6 border bg-gray-300'>Login</button></NavLink>   
           </div>

              <div className='md:hidden'>
                 <button onClick={()=>setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes/> : <FaBars/>}
                 </button>
              </div>
           </div>
           {isOpen &&(
             
           <div className=' md:hidden flex space-y-6 py-4 flex-col bg-white items-center'>
            <NavLink to='/' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Home</NavLink>
            <NavLink to='/gallery' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Gallery</NavLink>
            <NavLink to='/contact' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>Contact</NavLink>
            <NavLink to='/about' className='px-6 py-2 hover:bg-gray-600 hover:text-white'>About</NavLink>
           <NavLink to='/login'> <button className='py-2 px-6 border bg-gray-300'>Login</button></NavLink>  
           </div>
           )}

      </nav>
  )
}

export default Navbar
