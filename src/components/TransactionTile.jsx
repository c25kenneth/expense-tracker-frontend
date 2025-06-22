import React from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa'
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";

const TransactionTile = (props) => {
  return (
    <div className='flex flex-row justify-between items-center hover:bg-gray-200 p-3 rounded-lg'>

      <div className='flex flex-row items-center'>
        <div className={`flex bg-gray-200 p-4 mr-6 rounded-full shadow-sm w-12 h-12 items-center justify-center`}>
            <p className='md:text-md md:text-2xl'>{props.icon}</p>
        </div>
        <div>
            <p className='text-slate-700 font-semibold text-sm md:text-md'>{props.title}</p>
            <p className='text-gray-400 text-sm md:text-md'>{props.date}</p>
        </div>
      </div>
    
    {props.transaction == "minus" ? 
      (<div className='flex rounded-lg bg-red-100 p-2 items-center'>
        <FaMinus size={13} color='#fb2c36' className='mr-2'/>
        <p className='text-sm text-red-500'>{props.amount}</p>
        <FaArrowTrendDown size={13} color='#fb2c36' className='ml-2'/>
      </div>) :  (<div className='flex rounded-lg bg-green-100 p-2 items-center'>
        <FaPlus size={13} color='#00c951' className='mr-2'/>
        <p className='text-sm text-green-500'>{props.amount}</p>
        <FaArrowTrendUp size={13} color='#00c951' className='ml-2'/>
      </div>)
    }
    </div>
  )
}

export default TransactionTile
