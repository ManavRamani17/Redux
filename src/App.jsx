import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
// import { toggle } from './slice'
// import { decreament, increament } from './sliceincreament'
import { deleteuser, updateuser } from './userslice'

function App() {
  // const Theme = useSelector((state)=>state.dark.value)
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  // const[editid,setEditid]=useState(null)

  const userslice = useSelector((state)=>state.user)
  // console.log(userslice);
  const dispatch = useDispatch()
  
  function handleSubmit(e){
    e.preventDefault()
    if(editid){
      dispatch(updateuser({id:editid,name,email}))
      setEditid(null) 
    }
     
  }
  function handleEdit(user){
    setName(user.name)
    setEmail(user.email)
    setEditid(user.id)
  }
  function handleDelete(id,name,email){
    dispatch(deleteuser({id,name,email}))
  }

  return (
    <>
      {/* <h1>{Theme}</h1>
      <button onClick={()=>{
        dispatch(toggle())
      }}>Toggle</button> */}
      
      {/* <h1>{counterslice}</h1>
      <button onClick={()=>{dispatch(increament())}}>increament</button>
      <button onClick={()=>{dispatch(decreament())}}>decreament</button> */}

      <label htmlFor="name">Name</label>
      <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <h1>{name}</h1>
      <label htmlFor="email">Email</label>
      <input type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <h1>{email}</h1>
      <button onClick={handleEdit}>edit</button>
      <button onClick={handleDelete}>delete</button>
      <button onClick={handleSubmit}>submit</button>
      
     </>

  )
}

export default App

