import React, { useState } from 'react'

const App = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [num, setNum] = useState('')
  const [allUsers, setAllUsers] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault()

     let newAllUsers = [...allUsers]

    newAllUsers.push({name,email,num})
    setAllUsers(newAllUsers)
    setName("")
    setEmail("")
    setNum("")
  }


  return (
    <div className='main'>
      <form onSubmit={(e)=>{submitHandler(e)}}>
        <h1>Add Contact</h1>
        <input value={name} 
          onChange={(e)=>{
            setName(e.target.value)
          }}
        type="text" placeholder='Enter Name' />
        <input value={email} 
          onChange={(e)=>{
            setEmail(e.target.value)
          }}
        type="email" placeholder='Enter Email' />
        <input value={num} 
          onChange={(e)=>{
            setNum(e.target.value)
            
          }}
        type="text" placeholder='Enter Phone Number' />
        <button>Save Contact</button>
      </form>
      <div className='contact-card'>
        <h1>Saved Contact</h1>
        {allUsers.map(function(elem){
          return <div className='contact'>
                    <h3>{elem.name}</h3>
                    <h4>email: {elem.email}</h4>
                    <h4>number: {elem.num}</h4>
                    </div>
        })}
      </div>
    </div>
  )
}

export default App