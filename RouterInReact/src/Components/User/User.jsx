import React from 'react'
import { useParams } from "react-router-dom";



function User() {
  const {userid} = useParams()
  return (
    <div className='w-2/3 h-20 text-white text-3xl font-semibold bg-slate-800 m-5 p-5'>
      Users:{userid}
    </div>
  )
}

export default User
