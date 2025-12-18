import React from 'react'
import { IoTrashBinSharp } from 'react-icons/io5'

const DashBoard = ({ transactions }) => {


  const income = transactions
  .filter((transactions) => transactions.amount > 0)
    .reduce((acc, transactions) =>  acc + transactions.amount, 0)

     const expense = transactions
  .filter((transactions) => transactions.amount < 0)
    .reduce((acc, transactions) =>  acc + transactions.amount, 0)
    
       const balance  = transactions.reduce((acc, transactions) =>  acc + transactions.amount, 0)




  return (


    <div className="grid grid-cols-1  md:grid-cols-3 gap-4  ">
      <div className='bg-[#3c467b]  p-6   rounded-2xl  '>
        <h1 className='text-2xl font-bold  my-2  text-white '>Income : </h1>
        <h1 className='text-6xl font-black  text-white '>{income}</h1>

      </div>

      <div className='bg-[#5C5470]  p-6  rounded-2xl '>
        <h1 className='text-2xl font-bold   my-2  text-white '>Expense : </h1>
        <h1 className='text-6xl font-black  text-white '>{expense}</h1>

      </div>

      <div className='bg-[#395B64] p-6    rounded-2xl '>
        <h1 className='text-2xl font-bold  my-2  text-white '>Balance : </h1>
        <h1 className='text-6xl font-black  text-white '>{balance}</h1>

      </div>
    </div>
  )
}

export default DashBoard