import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  let [length, setLength] = useState(8);
  let [Number, setNumber] = useState(false);
  let [character, setCharacter] = useState(false);
  let [password,setpassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,10);
    window.navigator.clipboard.writeText(password);
  }, [password]);


  let passwordGenerator = useCallback(
    ()=>{
      let pass ="";
      let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      if(Number) str = str + "123456789";
      if(character) str = str + "!@#$%^&*/";
  
      for(let i=0; i < length ;i++){
       let index = Math.floor(Math.random() * str.length);
       pass= pass + str.charAt(index);
      }
      setpassword(pass);
    }
    ,[length,Number,character]);

  useEffect( ()=>{ passwordGenerator() }
  ,[passwordGenerator]);



  return (
    <>
      <h1 className='text-white text-center text-5xl my-3'>Password Generator</h1>
      <div className='flex justify-center items-center flex-row'>
        <div className='bg-black h-52 w-2/3 text-white rounded-lg flex justify-center items-center flex-col p-3'>
          <div className='flex justify-center items-center gap-4 h-full w-full'>
            <input type="text" className='rounded w-2/3 h-1/3 px-5 py-3 text-black font-semibold text-2xl' value={password} readOnly/>
            <button className='text-3xl bg-red-800 px-5 py-2 rounded text-center hover:bg-red-900 hover:scale-110 hover:ease-out duration-300'
            onClick={copyPasswordToClipboard}>Copy</button>
          </div>
          <div className='flex justify-evenly items-center w-2/3 mb-5 '>
            <div className='flex justify-center items-center flex-row gap-3'>
              <input type="range" min={6} max={100} value={length}
                onChange={(e) => setLength(e.target.value)} className='cursor-pointer' />
              <label className='text-xl font-bold'>length of password({length})</label>
            </div>
            <div className='flex justify-center items-center flex-row gap-3'>
              <input type="checkbox" defaultChecked={Number} className='h-4 w-5'
              onChange={() => setNumber((prev)=> !prev)} />
              <label className='text-xl font-bold'>Numbers</label>
            </div>
            <div className='flex justify-center items-center flex-row gap-3'>
              <input type="checkbox" defaultChecked={character} className='h-4 w-5'
               onChange={() => setCharacter((prev)=> !prev)} />
              <label className='text-xl font-bold'>Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
