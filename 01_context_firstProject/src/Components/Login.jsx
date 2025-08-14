import React, { useContext, useState } from 'react'
import userContext from '../Context/userContext'

function Login() {
    const [username,setUsername] = useState("") 
    const [password,setPassword] = useState("") 

    const {setUser} = useContext(userContext)

    const handleSubmit = (e) => {
       e.preventDefault();
       setUser(username)
    }
  return (
    <div className='flex justify-center items-center flex-col'>
        <h2 className='text-center text-white font-bold text-3xl m-5'>Login</h2>

        <input
         className='m-5 p-5 text-black font-semibold'
         type='text'
        value={username}
        onChange={(e) => setUsername(e.target.value) }
        placeholder='username'  />
        <input
         className='m-5 p-5 text-black font-semibold'
        type='text' 
        value={password}
        onChange={(e) => setPassword(e.target.value) }
        placeholder='password'  />
        <button
        className='bg-red-700 p-3 font-semibold'
        onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
