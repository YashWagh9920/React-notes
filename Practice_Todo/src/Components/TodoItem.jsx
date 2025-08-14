import React, { useState } from 'react'
import TodoContextAccess from "../Context/TodoContext";

function TodoItem({todo}) {
  
  const [todoMsg,setTodoMsg] = useState(todo.task);
  const [isTodoEditable,setIsTodoEditable] = useState(false);
  const {editTodo,deleteTodo,changeValueOfCompleted} = TodoContextAccess();

  const update = ()=>{
    editTodo(todo.id,{...todo,task:todoMsg});
    setIsTodoEditable(false)
  }

  return (
    <div className='flex justify-center items-center w-full m-4'>
    <div class="flex items-center  p-2 bg-emerald-700 rounded-lg w-2/3">
       <input type="checkbox" class="mr-2 cursor-pointer h-5 w-5"
       checked={todo.isCompleted}
       onChange={()=>changeValueOfCompleted(todo.id)}
        />
       <input type="text" 
       className= {`p-2 m-1 w-full rounded-lg text-2xl font-semibold bg-emerald-700 ${isTodoEditable ? "border-black border-solid border-2 px-2" : "border-transparent"} ${todo.isCompleted ? "line-through":"" }`}
       value={todoMsg}
       onChange={(e)=>setTodoMsg(e.target.value)}
       readOnly = {!isTodoEditable}
       />
       <button className="ml-2 px-2 py-1 border-2 border-solid border-black text-xl  bg-orange-600 hover:bg-orange-700 rounded-lg "
       disabled = {todo.isCompleted}
       onClick={()=>{
         if(isTodoEditable){
          update();
         }
         else{
          setIsTodoEditable((prev)=>!prev)
         }


       }}
       >
           Edit
       </button>
       <button className="ml-2 p-1 bg-red-600 border-2 border-solid border-black text-xl hover:bg-red-700 rounded-lg"
       onClick={()=>deleteTodo(todo.id)}
       >
         Delete
       </button>
   </div>
   </div>
  )
}

export default TodoItem
