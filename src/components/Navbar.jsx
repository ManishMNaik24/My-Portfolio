import React, { useState } from 'react'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Navbar = () => {
    const [menu, setmenu] = useState(false)
  return (
    <nav className='fixed top-0 left-0 right-0 flex justify-between w-[100vw] p-2'>
        <div className='flex justify-between font-bold p-2 ml-[1vw]'>
            <AnchorLink href='#home'><button className='bg-[#333333] p-2 hover:bg-white hover:text-black hover:scale-110 hover:cursor-pointer'>Portfolio</button></AnchorLink>
        </div>

        <button onClick={()=>{setmenu((!menu))}} className='md:hidden mr-4 text-2xl font-bold hover:cursor-pointer hover:text-gray-700'>
        ☰
        </button>
        {menu && (
            <div className='md:hidden fixed top-15 right-4 font-bold hover:cursor-pointer bg-[#333333] p-2'>
                <AnchorLink className='block hover:scale-110 hover:text-gray-400' href='#home'>Home</AnchorLink>
                <AnchorLink className='block hover:scale-110 hover:text-gray-400' href='#about'>About</AnchorLink>
                <AnchorLink className='block hover:scale-110 hover:text-gray-400' href='#projects'>Projects</AnchorLink>
                <AnchorLink className='block hover:scale-110 hover:text-gray-400' href='#skills'>Skills</AnchorLink>
                <AnchorLink className='block hover:scale-110 hover:text-gray-400' href='#contact'>Contact</AnchorLink>   
            </div>
        )
        }
            
        <div className='hidden md:flex justify-between font-bold gap-10 p-2 mr-[1vw] mt-[1vh] hover:cursor-pointer'>
            <AnchorLink className='hover:scale-110 hover:text-gray-400' href='#home'>Home</AnchorLink>
            <AnchorLink className=' hover:scale-110 hover:text-gray-400' href='#about'>About</AnchorLink>
            <AnchorLink className=' hover:scale-110 hover:text-gray-400' href='#projects'>Projects</AnchorLink>
            <AnchorLink className=' hover:scale-110 hover:text-gray-400' href='#skills'>Skills</AnchorLink>
            <AnchorLink className=' hover:scale-110 hover:text-gray-400' href='#contact'>Contact</AnchorLink>   
        </div>
        
    </nav>
  )
}

export default Navbar
