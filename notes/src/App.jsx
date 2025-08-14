import { useEffect, useState } from 'react'
import Notes from './Components/Notes';


function App() {
  const [notes, setNotes] = useState(localStorage.getItem('notes') ? JSON.parse(localStorage.getItem('notes')) : []);

  const [input, setInput] = useState("");

  const generateRandomPosition = () => {
    let posArr = [Math.floor(Math.random() * window.innerWidth), Math.floor(Math.random() * window.innerHeight)]
    return posArr;
  }

  const addNote = (e) => {
   e.preventDefault();
   if(!input) return;
   let xpos = Math.floor(Math.random() * window.innerWidth);
   let ypos = Math.floor(100 + (Math.random() * window.innerHeight));

   while (xpos > window.innerWidth - 250 || ypos > window.innerHeight - 200 ) {
      let arr = generateRandomPosition();
      xpos = arr[0];
      ypos = arr[1];
   }

   const note = {
    id:notes.length + 1,
    text:input,
    x:xpos,
    y:ypos
   }

   setNotes([...notes,note]);
   setInput("");
  }

  useEffect(() => {
    localStorage.setItem('notes',JSON.stringify(notes))
  },[notes])

  return (
    <>
    <div className='flex justify-center items-center m-5'>
    <form
     className='flex gap-2'
     onSubmit={(e)=> addNote(e)}>
      <input type="text" placeholder="Enter note ..."
      value={input}
      onChange={(e)=> setInput(e.target.value)}
      className='border-2 border-gray-300 rounded-md p-2 w-80'
       />
      <input type="submit" placeholder='Add Note'
      className='bg-blue-500 text-white p-2 rounded-md cursor-pointer'
      />
      </form> 

      <Notes notes={notes} setNotes={setNotes}/>
    </div>
    </>
  )
}

export default App
