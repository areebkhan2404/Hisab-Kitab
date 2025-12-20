import React, { useEffect, useState } from 'react'

const Modal = ({ showModal, handleModal, addTransaction, edit, updateTransaction }) => {

  const [text, setText] = useState("")
  const [amount, setAmount] = useState("")




  const handlesubmit = (e) => {

    e.preventDefault()

    !edit.isEdit ?
      addTransaction({
        id: crypto.randomUUID(),
        text,
        amount: parseInt(amount)

      }) :
        updateTransaction({

        id: edit.transaction.id,
        text,
        amount: parseInt(amount)

      })

      





    // addTransaction({

    //   id: crypto.randomUUID(),
    //   amount: parseInt(amount),
    //   text: text
    // })

    handleModal()

    setAmount("")
    setText("")

  }

  useEffect(() => {

    setAmount(edit.transaction.amount)
    setText(edit.transaction.text)
  }, [edit])




  return (
    <div className={showModal ? "  duration-150 h-[80vh] flex items-center  flex-col justify-center rounded-md  shadow-xl absolute left-11 top-25 w-[88%]  md:w-[95%] p-8 bg-[#5C5470] "  : " hidden "}>
      <h1 className='my-6 font-bold  text-white text-4xl '>Enter Your Transaction</h1>
      <form onSubmit={handlesubmit}>
        <input required value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder='Enter Amount ' className='border border-gray-400 rounded-md text-white  w-full p-2.5 my-2' />
        <input required value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder='Enter Transaction ' className='border border-gray-400  text-white rounded-md w-full p-2.5 my-2' />
        <button type='submit' className='my-4 bg-[#DBD8E3] hover:bg-[#c0bac9] rounded-md  text-black font-semibold w-full p-2.5  cursor-pointer  '>Save Transaction </button>
       
      </form>
       <button onClick={handleModal}  className="my-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md p-2.5 w-full   lg:w-145">Close </button>
    </div>
    
  )
}

export default Modal
