import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navigation = () => {
    const  navigate = useNavigate()
  return (
    <div className='flex gap-10 bg-purple-200 px-4 py-2 '>

            <button 
            onClick={()=>{
            navigate(-1)
            }}
            className='bg-amber-400 px-4 py-2 rounded-2xl text-xl cursor-pointer active:scale-95 transition '>Back Button</button>
            <button 
            onClick={()=>{
                navigate(1)
            }}
            className='bg-amber-400 px-4 py-2 rounded-2xl text-xl cursor-pointer active:scale-95 transition' >Next Button </button>
            <button
            onClick={()=>{
                navigate('/')
            }}
            className='bg-amber-400 px-4 py-2 rounded-2xl text-xl cursor-pointer active:scale-95 transition'>Home Screen Button</button>
      
    </div>
  )
}

export default Navigation
