import React from 'react'
import { Link } from 'react-router-dom';
import { BookOpen, Plus, Home, Library } from 'lucide-react';
const Navbar = () => {
  return (
    <nav className='w-full h-20 bg-gray-900 shadow-lg flex items-center justify-between px-6 lg:px-12 sticky top-0 z-50'>
        <div className='flex items-center gap-3'>
            <div className='w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center shadow-lg'>
                <Library className='text-white' size={28} />
            </div>
            <div className='text-white'>
                <h1 className='text-xl font-bold tracking-tight'>BookStore</h1>
                <p className='text-xs text-gray-400'>Manage your library</p>
            </div>
        </div>
        <div className='flex items-center gap-3'>
            <Link to='/' className='flex items-center gap-2 px-5 py-2.5 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all duration-300 font-medium'>
                <Home size={20} />
                <span>Home</span>
            </Link>
            <Link to='/add-book' className='flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-all duration-300 font-semibold shadow-md hover:shadow-lg'>
                <Plus size={20} />
                <span>Add Book</span>
            </Link>
        </div>
    </nav>
  )
}

export default Navbar