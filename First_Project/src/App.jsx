import { useState } from 'react'
import './App.css'



function App() {
  const [color, setColor] = useState("black");

  let changeColor=document.body.style.backgroundColor=color;


  return (
    <>
<div class="flex flex-col space-y-6 md:flex-row md:space-x-2 md:space-y-0 bg-slate-500 px-5 py-7 rounded-2xl">
  <button
  onClick={()=> setColor("red")}
    type="button"
    className="rounded-md bg-red-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
  >
    Red
  </button>
  <button
   onClick={()=> setColor("green")}
    type="button"
    className="rounded-md bg-green-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-600"
  >
    Green
  </button>
  <button
  onClick={()=> setColor("blue")}
    type="button"
    className="rounded-md bg-blue-800 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
  >
    Blue
  </button>
  <button
  onClick={()=> setColor("olive")}
    type="button"
    className="rounded-md bg-olive px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
  >
    Olive
  </button>

  <button
  onClick={()=> setColor("gray")}
    type="button"
    className="rounded-md bg-gray-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
  >
    Gray
  </button>
  <button
  onClick={()=> setColor("yellow")}
    type="button"
    className="rounded-md bg-yellow-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-600"
  >
    Yellow
  </button>
  <button
  onClick={()=> setColor("pink")}
    type="button"
    className="rounded-md bg-pink-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
  >
    Pink
  </button>
  <button
  onClick={()=> setColor("purple")}
    type="button"
    className="rounded-md bg-purple-800 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
  >
    Purple
  </button>
  <button
    type="button"
    onClick={()=> setColor("lavender")}
    className="rounded-md bg-lavendar px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-600"
  >
    Lavendar
  </button>
  <button
  onClick={()=> setColor("white")}
    type="button"
    className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-black shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
  >
    White
  </button>
  <button
  onClick={()=> setColor("black")}
    type="button"
    className="rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm hover:/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
  >
    Black  
    </button>
</div>

    </>
  )
}

export default App
