import React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LINKS } from '../../static'

const Header = () => {
    const { pathname } = useLocation();
    const isBlack = pathname.startsWith("/service");

    return (
        <header className={`${isBlack ? "bg-black" : "bg-black"} text-white`}>
            <nav className='h-20 container mx-auto flex gap-6 items-center justify-between'>
                <Link to={"/"}>
                    <div className='text-xl font-bold'>Logoo</div>
                </Link>
                <ul className='flex gap-4'>
                    {
                        LINKS?.map((link) => (

                            <li key={link.id}>
                                <NavLink className={({ isActive }) => `text-base uppercase ${isActive ? "text-blue-800 underline" : ""}`} to={link.path}>{link.text}</NavLink>
                            </li>
                        ))
                    }
                </ul>
            </nav>
        </header>
    )
}

export default Header