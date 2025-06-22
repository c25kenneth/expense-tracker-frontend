import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const PasswordTextField = () => {
  const [showPassword, setShowPassword] = useState(false); 
  return (
    <div className='flex items-center relative'>
      <input className='w-full p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none' type={showPassword ? 'text' : 'password'} placeholder='Min 8 Characters' />
      {(!showPassword) ? <AiOutlineEyeInvisible className='absolute right-3 top-1/2 transform -translate-y-1/2' size={20} onClick={() => {setShowPassword(!showPassword)}}/> : <AiOutlineEye className='absolute right-3 top-1/2 transform -translate-y-1/2' size={20} onClick={() => {setShowPassword(!showPassword)}}/>}
    </div>
  )
}

export default PasswordTextField
