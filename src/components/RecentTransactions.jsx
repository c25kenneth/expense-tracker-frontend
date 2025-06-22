import React from 'react'
import TransactionTile from './TransactionTile'

const RecentTransactions = () => {
  return (
    <div className='rounded-xl border border-gray-300 p-6 w-full md:w-[50%] mt-6 md:mt-8'>
        <div className='flex flex-row justify-between items-center'>
            <p className="text-md md:text-xl">Recent Transactions</p>
            <button className='bg-gray-200 p-2 rounded-lg hover:bg-gray-300 hover:cursor-pointer'>See All <span className='pl-2 font-bold'>&rarr;</span> </button>
        </div>

        <div className='mt-8'>
            <TransactionTile icon={"🛍️"} title={"Shopping"} date={"17th Feb 2025"} transaction={"minus"} amount={"$430"}/>
            <TransactionTile icon={"✈️"} title={"Travel"} date={"13th Feb 2025"} transaction={"minus"} amount={"$670"}/>
            <TransactionTile icon={"💼"} title={"Salary"} date={"12th Feb 2025"} transaction={"plus"} amount={"$12,000"}/>
            <TransactionTile icon={"💡"} title={"Electricity Bill"} date={"11th Feb 2025"} transaction={"minus"} amount={"$200"}/>
            <TransactionTile icon={"🏦"} title={"Loan Repayment"} date={"10th Feb 2025"} transaction={"minus"} amount={"$600"}/>
        </div>
    </div>
  )
}

export default RecentTransactions
