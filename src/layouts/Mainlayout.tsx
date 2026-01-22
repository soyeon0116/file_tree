import { Outlet } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import ClearIcon from '@mui/icons-material/Clear';
import { useState } from 'react';
import Sidebar from '../components/common/Sidebar';

export default function Mainlayout() {
    const [isOpen, setIsOpen] = useState(true)
  return (
    <div className='flex flex-col h-screen'>
        <header className='h-[60px] border-b-gray-300 border '>
            <button onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? 
                   <ClearIcon/>: <MenuIcon/> 
                }
            </button>
            HEADER 내용
        </header>
        <div className='flex flex-1'>
            <nav className={`${isOpen ? 'w-64' : 'w-0'} bg-gray-700 text-white transition-all duration-300`}>
                <Sidebar/>
            </nav>
            <div className='felx-1 p-2'><Outlet/></div>
        </div>
    </div>
  )
}
