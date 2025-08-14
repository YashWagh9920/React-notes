import Input from './Components/Input'
import TodoItem from './Components/TodoItem'
import { useSelector } from 'react-redux';


function App() {
  
  
  const Todos = useSelector((state) => state.todos)


  return (
    <>
      <Input />
      {
        Todos.map((todo) => (
          <div key={todo.id} className='w-full flex justify-center items-center'>
            <TodoItem todo={todo} />
          </div>
        ))
      }
    </>
  )
}

export default App
