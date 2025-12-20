import React from 'react'
import { FaPlus } from 'react-icons/fa'


const Navbar = ({ handleModal }) => {
  return (
    <nav className='py-6 px-8 bg-[#C1D0B5] flex item center justify-between  rounded-md '>
    
        <h1 className='text-black   font-bold text-4xl'> Hisab-Kitab</h1>

  
      <button onClick={handleModal} className='  hover:bg-[#86A789] rounded-md cursor-pointer py-1.5  px-2.5  border   text-black  font-bold   flex items-center justify-between space-x-3  '> <h1 className='text-xl'>Add</h1> <FaPlus /> </button>

    </nav>
  )
}

export default Navbar