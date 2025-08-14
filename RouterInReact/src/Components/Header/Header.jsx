import {React,useState} from 'react'
import {  Link,NavLink} from "react-router-dom";

function Header() {
  const [data,setdata]=useState(Math.round(Math.random() * 10 ));
  return (
    <div className='flex justify-evenly items-center bg-black text-white w-screen h-14 px-5 py-10 sticky top-0 z-10'>
    <div className='text-3xl font-bold'>Your <span className='text-orange-500'>Logo</span></div>
    <div className='flex justify-evenly items-center gap-14 text-xl font-semibold'>
      <NavLink to="/"  className={({isActive})=>{ return `${isActive ? "text-orange-600" : "text-white"}`}}>Home</NavLink>
      <NavLink to="/About" className={({isActive})=>{return `${isActive?"text-orange-600":"text-white"}`}}>About us</NavLink>
      <NavLink to="/Contact" className={({isActive})=>{return `${isActive?"text-orange-600":"text-white"}`}}>Contact us</NavLink>
      <NavLink to="/Github" className={({isActive})=>{return `${isActive?"text-orange-600":"text-white"}`}}>Github</NavLink>
      <NavLink to={`/User/${data}`} className={({isActive})=>{return `${isActive?"text-orange-600":"text-white"}`}}>User</NavLink>
    </div>
   <div className='flex justify-evenly items-center gap-10 '>
   <Link to="#" className='bg-red-700 rounded-lg px-5 py-2 '>login</Link>
   <Link to="#" className='bg-yellow-700 rounded-lg px-2 py-2'>Get Started</Link>
   </div>
  </div>
  )
}

export default Header

