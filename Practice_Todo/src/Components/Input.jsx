import React, { useState } from 'react'
import TodoContextAccess from '../Context/TodoContext'

function Input() {
 
  const {addTodo} = TodoContextAccess();

  const [todo,setTodo] = useState("");

  const add = (e)=>{
       e.preventDefault();
       if (!todo) return

       addTodo({
        task:todo,
        completed:false
       });

       setTodo("");
  }

  return (
    <div className='flex justify-center items-center w-full mb-10'>
      <form className='w-full flex justify-center items-center gap-5 m-10 p-5' onSubmit={add} >
        <input type="text"
        className='w-1/2 h-12 p-2 rounded-lg text-2xl font-semibold'
        placeholder='write todos ...'
        value={todo}
        onChange={(e)=>{setTodo(e.target.value)}}
         />
         <button className='h-12 rounded-lg bg-green-700 text-2xl font-semibold px-3 py-1 '>ADD</button>
      </form>
     </div>
  )
}

export default Input
