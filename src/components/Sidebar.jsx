import React from 'react'
import SidebarTile from './SidebarTile'
import { MdOutlineDashboard, MdOutlineLogout, MdOutlineMonetizationOn, MdOutlineWallet, } from "react-icons/md";
import CircularProfileImage from "../assets/profile-user-round-black-icon-symbol-hd-png-701751695033512ycgy0udtoj-removebg-preview.png"

const Sidebar = () => {
  return (
    <aside className='h-full w-[17%] border-r-1 border-slate-100 hidden md:block'>

        <div className='flex flex-col items-center'>
          <img src={CircularProfileImage} className='w-30 mt-3'/>
          <p className='mt-2'>Mike William</p>
          <div className='flex flex-col justify-center items-start mt-8 w-full px-2'>
            <SidebarTile text={"Dashboard"} icon={<MdOutlineDashboard size={30}/>}/>
            <SidebarTile text={"Income"} icon={<MdOutlineWallet size={30}/>}/>
            <SidebarTile text={"Expense"} icon={<MdOutlineMonetizationOn size={30}/>}/>
            <SidebarTile text={"Logout"} icon={<MdOutlineLogout size={30}/>}/>
          </div>
        </div>

    </aside>
  )
}

export default Sidebar
