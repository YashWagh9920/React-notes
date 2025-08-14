import React, { useContext } from 'react'
import userContext from '../Context/userContext'

function Profile() {

    const {user} = useContext(userContext)
    if (!user){
        return  <div className='text-5xl text-red-800 text-center font-semibold'>please login</div>
    }
    else{
        return <div className='text-5xl text-white text-center font-semibold'>hello {user}</div>
    }
}

export default Profile
