import { useState } from 'react'
import './App.css'
import Card from './components/Card'

const myArr=[1,2,3];
const obj={
  username1:"Dell Laptop"
}
const obj2={
  username1:"HP Laptop"
}


function App() {

  return (
    <>
    <h2 className='bg-gray-800 text-slate-100 text-3xl p-5 rounded-xl mb-5'>Tailwind CSS</h2>
    <Card response="login" myArr={myArr} myobj1={obj}/>
    <Card myobj1={obj2}/>
    </>
  )
}

export default App
