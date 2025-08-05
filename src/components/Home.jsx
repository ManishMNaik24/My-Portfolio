import React from 'react'
import coder from '../assets/coder-logo.png'
import TextChange from './Textchange'
import { PiLinkedinLogoFill } from "react-icons/pi";
import { RiTwitterXFill } from "react-icons/ri";
import { FaGithub } from "react-icons/fa";

const Home = () => {
  return (
    <div id='home' className='flex justify-between bg-black h-[100vh] w-full'>
          <div>
              <h1 className='text:xl w-[50%] mt-50 md:w-auto ml-6 md:ml-12 md:mt-64 md:text-4xl font-bold text-gray-300'>
                <TextChange/>
              </h1>
              <h1 className='text-0.5xl w-[50%] ml-7 mt-6 md:text-3xl md:ml-20 md:mt-15 font-bold text-white'>I'm Manish M</h1>
              <h1 className='text-0.5xl w-[50%] ml-7 mt-2 md:text-2xl md:ml-20 md:mt-5 font-bold text-white'><span className='block md:inline text-gray-300 mr-2'>Computer Science</span>Student</h1>
              <h1 className='text-0.5xl w-[60%] ml-7 mt-10 md:text-2xl md:ml-20 md:mt-20 md:w-full'>Coding my passion into reality. Explore my work and let's connect!</h1>
              <div className='flex justify-between mt-10 ml-10 gap-5 md:ml-20 w-[20%]'>
                <a href='https://x.com/NaikM5503'><RiTwitterXFill className='block h-10 w-10  hover:scale-120 hover:cursor-pointer'/></a>
                <a href='https://www.linkedin.com/in/manish-m-naik-8670442b3/'><PiLinkedinLogoFill className='block h-10 w-10  hover:scale-120 hover:cursor-pointer'/></a>
                <a href='https://github.com/ManishMNaik24'><FaGithub className='block h-10 w-10  hover:scale-120 hover:cursor-pointer'/></a>
              </div>
          </div>
          <div>
            <img src={coder} className='h-40 w-40 mr-10 p-2 md:h-80 md:w-80 mt-60 md:mr-30'></img>
          </div>
        </div>
  )
}

export default Home
