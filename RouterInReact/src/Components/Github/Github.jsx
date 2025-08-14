import { useEffect,useState } from "react";
import React from 'react'
import { useLoaderData } from "react-router-dom";

function Github() {
    const data =useLoaderData();
   
   
  return (
    <>
    <div className='flex justify-center items-center m-5'>
    <div className='w-2/3 h-20 text-white text-3xl font-semibold bg-slate-800 m-5 p-5 rounded-2xl text-center'>
      Followers:{data.followers}
    </div>
    </div>
    <div className='flex justify-center items-center m-5'>
      <img className="rounded-3xl" src={data.avatar_url} alt="Github image" />
    </div>
    </>
  )
}

export default Github
