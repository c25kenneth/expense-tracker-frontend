import React from 'react'

const EmailTextField = () => {
  return (
    <div>
      <input className='w-full p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none' type="text" placeholder='john@example.com'/>
    </div>
  )
}

export default EmailTextField

import React from 'react'

const EmailTextField = () => {
  return (
    <div>
      <input className='w-full p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none'
        type="text" placeholder='john@example.com'/>
    </div>
  )
}

export default EmailTextField

+

import React from 'react'

const EmailTextField = () => {
  return (
    <div>
      <input className='w-full p-3 bg-slate-100 rounded-md border border-slate-300 focus:outline-none
                      transition-colors duration-300 focus:bg-white focus:border-blue-500' 
        type="text" placeholder='john@example.com'/>
    </div>
  )
}

export default EmailTextField