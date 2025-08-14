import React, { useState } from 'react'
import {useDispatch,useSelector} from "react-redux"
import {deleteTodo,updateTodo,completedStatus} from "../features/todoSlice"

function TodoItem({todo}) {
  
  const [todoMsg,setTodoMsg] = useState(todo.todo);
  const [isTodoEditable,setIsTodoEditable] = useState(false);

  const dispatch = useDispatch() ;


  return (
    <div className='flex justify-center items-center w-5/6 m-4'>
    <div className="flex items-center  p-2 bg-emerald-700 rounded-lg w-2/3">
       <input type="checkbox" className="mr-2 cursor-pointer h-5 w-5"
       checked={todo.iscompleted}
       onChange={()=> dispatch(completedStatus(todo.id))}
        />
       <input type="text" 
       className= {`p-2 m-1 w-full rounded-lg text-2xl font-semibold bg-emerald-700 
                   ${isTodoEditable ? "border-black border-2 border-solid" : "border-transparent focus:border-transparent focus:outline-none"}
                   ${todo.iscompleted ? "line-through border-transparent px-0 focus:border-transparent focus:outline-none" : ""}`}
       value={todoMsg.charAt(0).toUpperCase() + todoMsg.slice(1)}
       onChange={(e)=>setTodoMsg(e.target.value)}
       readOnly = {!isTodoEditable}
       />
       <button className={`ml-2 px-2 py-1 border-2 border-solid border-black text-xl  bg-orange-600 hover:bg-orange-700 rounded-lg 
        ${todo.iscompleted ? "hidden": ""}`}
       onClick={()=>{
         if(isTodoEditable){
          dispatch(updateTodo(todo.id,todoMsg))
          setIsTodoEditable(false)
         }
         else{
          setIsTodoEditable(true)
         }


       }}
       >
           Edit
       </button>
       <button className="ml-2 p-1 bg-red-600 border-2 border-solid border-black text-xl hover:bg-red-700 rounded-lg"
       onClick={()=> dispatch(deleteTodo(todo.id))}
       >
         Delete
       </button>
   </div>
   </div>
  )
}

export default TodoItem
