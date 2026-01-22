import { useState } from "react";
import { Link } from "react-router-dom";


export default function Sidebar() {
    const [openMenu, setOpenMenu] = useState<{[key : string] : boolean}>({
        menu1 : true,
        menu2 : true,
    })

    const toggleMenu = (menu : string)=> {
        setOpenMenu(prev => ({
            ...prev,
            [menu] : !prev[menu]
        }))
    }
  return (
    <div className="h-full">
        <div className="text-white p-2 mb-1">
            <button type="button" className="font-bold text-lg mb-2" onClick={() => toggleMenu('menu1')}>
                메뉴 1
            </button>
            <div className={`flex flex-col gap-2 ml-4 overflow-hidden ${
                openMenu.menu1 ? "opacity-100" : "max-h-0 opacity-0"
                }`}>
                <Link to='/notice'>공지사항</Link>
                <Link to='/fileServer'>파일 서버</Link>
            </div>
        </div>
        <div className="text-white p-2 mb-2">
            <button type="button" className="font-bold text-lg mb-2" onClick={() => toggleMenu('menu2')}>
                메뉴 2
            </button>
            <div className={`flex flex-col gap-2 ml-4 overflow-hidden ${
                openMenu.menu2 ? "opacity-100" : "max-h-0 opacity-0"
                }`}>
                <Link to='/notice'>공지사항</Link>
                <Link to='/fileServer'>파일 서버</Link>
            </div>
        </div>
    </div>
  )
}
