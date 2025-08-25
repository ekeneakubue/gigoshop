import React from 'react'
import DesktopNav from '../desktopNav';
import MobileNav from '../mobileNav';


export default function Navbar() {
  return (
    <header className='sticky top-0 w-full border-b'>
        <DesktopNav/>
        <MobileNav/>
    </header>
  )
}
