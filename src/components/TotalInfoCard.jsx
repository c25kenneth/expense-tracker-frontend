const TotalInfoCard = (props) => {
  return (
    <div className='flex flex-row w-full items-center justify-start rounded-xl border border-gray-300 h-[100px] p-4 hover:bg-gray-100 hover:cursor-pointer'>
      <div className={`${props.color} p-2 rounded-full shadow-sm`}>
        {props.icon}
      </div>
      <div className='flex flex-col ml-5'>
        <p className='text-slate-600 text-md mb-2'>{props.label}</p>
        <p className='text-slate-600 text-xl font-semibold'>{props.balance}</p>
      </div>
    </div>
  )
}

export default TotalInfoCard