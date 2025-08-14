import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(10);

  const [eyeStatus,setEyeStatus] = useState("ri-eye-off-line")
  const [inputtype,setInputType] = useState("password")

  const changeStatus = ()=>{
    if(inputtype === "password"){
      setInputType("text");
     setEyeStatus("ri-eye-line")
    }
    else if(inputtype === "text"){
      setInputType("password")
      setEyeStatus("ri-eye-off-line")
    }
    
  }

  let addvalue = ()=>{
    let counter=count + 1;
    setCount((prevCounter)=>prevCounter + 1 );
    setCount((prevCounter)=>prevCounter + 1 );
    if(counter > 20){
       counter = 20 ;
       setCount(count);
    }
  }

  let removevalue = function(){
    let counter = count - 1;
    setCount(counter);
    if(counter < 0){
      counter = 0;
      setCount(counter);
    }
  }

  return (
    <>
    <div className='text-white bg-black/40'>
    <h1>Basic React App</h1>
    <h2>Counter is : {count}</h2>
    <button
    onClick={addvalue}>add value {count}</button>
    <button 
    onClick={removevalue}>remove value {count}</button>
    </div>


    <div className='bg-red-700/80 flex justify-center items-center mt-5 p-5 gap-4 rounded-lg'>
      <input type={inputtype}
       className='border-2 border-black rounded-md p-2 text-xl font-semibold'
      />
      <i onClick={()=> changeStatus()} className={`${eyeStatus} text-black cursor-pointer`}></i>
    </div>
    </>
  )
}

export default App
