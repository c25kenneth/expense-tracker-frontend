import React from 'react'
import OverviewChart from './OverviewChart'

const FinancialOverview = () => {
  return (
    <div className='flex flex-col rounded-xl border border-gray-300 p-6 w-full md:w-[50%] mt-6 md:mt-8 ml-4'>
      <p className="text-md md:text-xl">Financial Overview</p>

      <div className="flex flex-1 items-center justify-center min-h-[250px]">
        <OverviewChart />
      </div>
    </div>
  )
}

export default FinancialOverview
