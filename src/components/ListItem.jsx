import React from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { GrTransaction } from 'react-icons/gr'

const ListItem = ({ transaction , removeTransaction, editTransaction }) => {
  return (
  

               <li  className={transaction.amount > 0 ? "relative p-4 bg-blue-300 my-3" : "relative p-4 bg-red-300 my-3"}  >
            <h1 className='text-4xl font-bold '>{transaction.amount}</h1>
            <h2 className='text-xl font-semibold  my-2 '>{transaction.text}</h2>
            <div className='absolute top-4 right-4 '>
              <button  onClick={()=>editTransaction(transaction)} className='bg-yellow-500 hover:bg-yellow-600 p-1 px-2  text-white mx-1  rounded-md '> <FaEdit/> </button>
              <button  onClick={()=>removeTransaction(transaction.id)} className='bg-red-500 hover:bg-red-600 p-1 text-white mx-1  rounded-md  '> <FaTrash/> </button>
            </div>

          </li>
  )
}

export default ListItem;