import { useEffect, useState } from 'react'
import Input from './Components/Input'
import TodoItem from './Components/TodoItem'
import { TodoContextProvider,TodoContext  } from './Context/TodoContext'
import TodoContextAccess from './Context/TodoContext'


function App() {
  const [Todo,setTodos] = useState([]);

   const addTodo = (Todo)=>{
     setTodos((prev)=> [{id:Date.now(),...Todo},...prev] )
  }
   const editTodo = (id,Todo)=>{
     setTodos((prev)=> prev.map((todos)=> todos.id === id ? Todo : todos) )
  }
   const deleteTodo = (id)=>{
     setTodos((prev)=> prev.filter((todos)=> todos.id !== id ) )
  }
   const changeValueOfCompleted = (id)=>{
     setTodos((prev)=> prev.map((todos)=> todos.id === id ? {...todos,isCompleted:!todos.isCompleted} : todos ) )
  }

  useEffect(()=>{
    if (Todo && Todo.length > 0){
      localStorage.setItem("todos",JSON.stringify(Todo));
    }
  },[Todo]);
  useEffect(()=>{
     setTodos(JSON.parse(localStorage.getItem("todos")));
  },[]);

  return (
    <TodoContextProvider value={{Todo,addTodo,editTodo,deleteTodo,changeValueOfCompleted}}>
      <Input/>
      {
        Todo.map((todo)=>(
           <div key={todo.id} className='w-full'>
            <TodoItem todo={todo} />
           </div>
        ))
      }
    </TodoContextProvider>
  )
}

export default App
