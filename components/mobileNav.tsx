import Link from 'next/link'
import React from 'react'
import { HiMenuAlt3 } from "react-icons/hi";
import { BsCart4 } from "react-icons/bs";
import { FaOpencart } from "react-icons/fa";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function MobileNav() {
   
  return (
    <div>
        <Sheet>
            <div className='flex justify-between bg-gradient-to-r from-[#272626]  to-gray-600 text-white p-4 md:hidden'>
                <div className="text-[20px] flex items-center"><span className='text-3xl text-red-700 mr-2'><FaOpencart /></span>Gigo<span className='text-red-700'>Store</span></div>
                <SheetTrigger className='flex right-4 items-center text-3xl md:hidden'><HiMenuAlt3 /></SheetTrigger>
                <SheetContent className='bg-gray-600 text-white w-full'>
                    <ul className='flex absolute flex-col gap-4 top-16 items-center pt-8 text-center  h-full w-full'>
                        <Link href='/' className='border-b w-full pb-4 hover:bg-blue-50'><SheetTrigger className='w-full'>Home</SheetTrigger></Link>
                        <Link href='/products' className='border-b w-full pb-4 hover:bg-blue-50'><SheetTrigger className='w-full'>Products</SheetTrigger></Link>
                        <Link href='/contacts' className='border-b w-full pb-4 hover:bg-blue-50'><SheetTrigger className='w-full'>Contact Us</SheetTrigger></Link>
                        <Link href='/cart' className='border-b w-full pb-4 hover:bg-blue-50'><SheetTrigger className='w-full'><BsCart4 className='text-3xl color-red-500 w-full hover:text-white' /></SheetTrigger></Link>
                    </ul>   
                </SheetContent>
            </div>
        </Sheet>        
    </div>
  )
}
