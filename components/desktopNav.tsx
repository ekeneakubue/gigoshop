import Link from 'next/link'
import React from 'react'
import { BsCart4 } from "react-icons/bs";
import { FaOpencart } from "react-icons/fa";


export default function DesktopNav() {
  return (
    <div className='hidden md:flex items-center justify-between px-16 h-14 bg-gradient-to-r from-[#272626]  to-gray-600'>
        <div className="text-[20px] text-[#cbc8c8] flex items-center"><span className='text-3xl text-red-700 mr-2'><FaOpencart /></span>Gigo<span className='text-red-700'>Store</span></div>        
        <nav className='w-[70%] flex justify-between'>
            <ul className='flex gap-8 items-center'>
                <Link href='/' className='text-[#cbc8c8] hover:text-white'>Home</Link>
                <Link href='/products' className='text-[#cbc8c8] hover:text-white'>Products</Link>
                <Link href='/contacts' className='text-[#cbc8c8] hover:text-white'>Contact Us</Link>
                
            </ul>
            <div className='flex items-center justify-between w-[10%]'>                
                <Link href='/cart' className='text-3xl text-[#cbc8c8] hover:text-white'><BsCart4 /></Link>
                <span className='flex items-center justify-center w-8 h-8 rounded-full bg-amber-50'>h</span>
            </div>       
        </nav>
    </div>
  )
}
