import { Link } from "react-router-dom";
import { BookOpen, PlusCircle } from "lucide-react";
import React from "react";
const Navbar = () => {
  return (
    <nav className='bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <Link to='/' className='flex items-center gap-2 group'>
            <div className='bg-gradient-to-tr from-sky-500 to-indigo-500 p-2 rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-sky-200 shadow-lg'>
              <BookOpen className='text-white w-6 h-6' />
            </div>
            <span className='text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600'>
              Bookstore
            </span>
          </Link>

          <Link
            to='/add'
            className='flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all duration-300 hover:shadow-lg active:scale-95 text-sm font-medium'
          >
            <PlusCircle className='w-4 h-4' />
            <span>Add Book</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
