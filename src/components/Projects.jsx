import React from 'react'
import { FaSquareGithub } from "react-icons/fa6";

const Projects = () => {
  return (
    <div id='projects' className='flex flex-wrap justify-center bg-black pt-30 h-full w-[100vw] mt-20'>
        <h1 className='font-extrabold text-5xl'>Projects</h1>
        <div className='flex flex-wrap md:flex-nowrap md:justify-between justify-center items-center h-auto md:h-auto w-[100vw] p-2 md:p-5 gap-5 md:overflow-auto mt-30'>
            <div className='flex flex-wrap flex-shrink-0 justify-center bg-green-100 h-[50vh] md:h-[95%] w-[90vw] md:w-[24%] p-5 text-black rounded-2xl hover:scale-105 mb-4'>
                <h1 className='font-extrabold text-xl text-center underline'>Employee Management System</h1>
                <p className='font-bold text-center mt-15'>Employee Work Assignment & Management System built using React and Tailwind.</p>
                <a href='https://github.com/ManishMNaik24/Employee-Management'>
                    <FaSquareGithub className='mt-15 h-10 w-10 hover:cursor-pointer hover:scale-125'/>
                </a>
            </div>
            <div className='flex flex-wrap flex-shrink-0 justify-center bg-green-100 h-[50vh] md:h-[95%] w-[90vw] md:w-[24%] p-5 text-black rounded-2xl hover:scale-105 mb-4'>
                <h1 className='font-extrabold text-xl text-center underline'>Store Management System</h1>
                <p className='font-bold text-center mt-15'>Store Management System Involving management of Inventory , Cutomers , Suppliers , Employees and Orders across Multiple Branches</p>
                <a href='https://github.com/ManishMNaik24/STORE-MANAGEMENT-SYSTEM-DBMS'>
                    <FaSquareGithub className='mt-15 h-10 w-10 hover:cursor-pointer hover:scale-125'/>
                </a>
            </div>
            <div className='flex flex-wrap flex-shrink-0 justify-center bg-green-100 h-[50vh] md:h-[95%] w-[90vw] md:w-[24%] p-5 text-black rounded-2xl hover:scale-105 mb-4'>
                <h1 className='font-extrabold text-xl text-center underline'>Banking System</h1>
                <p className='font-bold text-center mt-15'>Developed as part of Data Structure and Algorithm course with core banking funtionalities</p>
                <a href='https://github.com/ManishMNaik24/DSA-project'>
                    <FaSquareGithub className='mt-15 h-10 w-10 hover:cursor-pointer hover:scale-125'/>
                </a>
            </div>
            <div className='flex flex-wrap flex-shrink-0 justify-center bg-green-100 h-[50vh] md:h-[95%] w-[90vw] md:w-[24%] p-5 text-black rounded-2xl hover:scale-105 mb-4'>
                <h1 className='font-extrabold text-xl text-center underline'>Automated Sketching with Robotic Arm</h1>
                <p className='font-bold text-center mt-15'>Automated Sketching with Robotic Arm using NLP for Visual Art Generation</p>
                <a>
                    <FaSquareGithub className='mt-15 h-10 w-10 hover:cursor-pointer hover:scale-125'/>
                </a>
            </div>
            <div className='flex flex-wrap flex-shrink-0 justify-center bg-green-100 h-[50vh] md:h-[95%] w-[90vw] md:w-[24%] p-5 text-black rounded-2xl hover:scale-105 mb-4'>
                <h1 className='font-extrabold text-xl text-center underline'>Password Generator</h1>
                <p className='font-bold text-center mt-15'> Tool to generate random secure passwords with varying length and charecters</p>
                <a href='https://github.com/ManishMNaik24/Password-Generator'>
                    <FaSquareGithub className='mt-15 h-10 w-10 hover:cursor-pointer hover:scale-125'/>
                </a>
            </div>
        </div>
    </div>
  )
}

export default Projects