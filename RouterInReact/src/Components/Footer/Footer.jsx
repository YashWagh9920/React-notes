import React from 'react'
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className='flex justify-around items-center bg-black text-white w-screen h-60 px-5 py-10 sticky top-0'>
    <div className='text-3xl font-bold'>Your <span className='text-orange-500'>Logo</span></div>
    <div className='flex justify-center items-center gap-20 cursor-pointer '>
      <div  className='flex justify-center items-start gap-3 flex-col '>
      <div className='text-xl font-semibold'>RESOURCES</div>
      <NavLink to="/" className={({isActive})=>{return `${isActive? "text-orange-600": "text-white"}`}}>Home</NavLink>
      <NavLink to="/About" className={({isActive})=>{return `${isActive? "text-orange-600": "text-white"}`}}>About</NavLink>
      </div>
      <div className='flex justify-center items-start gap-3 flex-col '>
      <div className='text-xl font-semibold'>FOLLOW US</div>
      <NavLink to="/Github" className={({isActive})=>{return `${isActive? "text-orange-600": "text-white"}`}}>Github</NavLink>
      <div>Discord</div>
      </div>
      <div className='flex justify-center items-start gap-3 flex-col '>
      <div className='text-xl font-semibold'>LEGAL</div>
      <div>Privacy Policy</div>
      <div>Terms & conditions</div>
      </div>
    </div>
  </div>
  )
}

export default Footer
