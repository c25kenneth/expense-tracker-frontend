import React from 'react'
import { FaWallet } from 'react-icons/fa'
import { useNavigate } from "react-router-dom"

const SidebarTile = (props) => {
  const navigate = useNavigate(); 
  return (
    <div className='flex flex-row items-center w-full text-slate-600 hover:text-gray-100 hover:bg-purple-500 rounded-xl px-2 py-2' onClick = {() => {
      if (props.text === "Logout") {
        navigate("/login")
      }
    }}>
      {props.icon}
      <p className='pl-4'> {props.text} </p>
    </div>
  )
}

export default SidebarTile
