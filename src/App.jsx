import React, { useState } from 'react'
import Navbar from './components/Navbar'
import DashBoard from './components/DashBoard'
import ListGroup from './components/ListGroup'
import ListItem from './components/ListItem'
import Modal from './components/Modal'

const App = () => {

  const [showModal, setShowModal ] = useState(false)
  
  const  handleModal = () => {
    

    setShowModal(showModal ? false : true )
  }

//  Transaction
  const   [transactions ,setTransactions ] = useState ([])
   


  //Edit  

  const [edit, setEdit ]= useState({

    transaction : {},
    isEdit : false 
})

  

  // Add transaction 

  const addTransaction = (transaction) => {

   setTransactions([transaction,  ...transactions])
  } 
 
  // Remove transaction 


  const removeTransaction = (id) => {

      setTransactions(transactions.filter(transaction => transaction.id  !== id ))
  }
 
  // Edit Transaction

  const editTransaction = (transaction ) => {
    setEdit({
      transaction : transaction ,
      isEdit : true
    })
    handleModal()
  }
  
  // update Transaction

 const  updateTransaction = (updatedTransaction) => {
     
  setTransactions(transactions.map(transaction => transaction.id  === updatedTransaction.id ?  updatedTransaction : transaction ) )
   setEdit({transaction : {} , isEdit : false }) 

 } 








  return (

    <div className='bg-[#E5E5CB] min-h-screen p-6 '>

      <Navbar handleModal={handleModal} />

      <div className='p-8   mh-screen' >
        <DashBoard  transactions={transactions} />
        <ListGroup   transactions={transactions} removeTransaction={removeTransaction} editTransaction={editTransaction}/>
          <Modal showModal={showModal}  handleModal={handleModal}  addTransaction={addTransaction}  edit={edit} updateTransaction={updateTransaction} />




      </div>

    </div>

  )
}

export default App
