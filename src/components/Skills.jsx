import React from 'react'
import { FaSquareGithub } from "react-icons/fa6";

const Skills = () => {
  return (
    <div id='skills' className='flex flex-wrap justify-center bg-black pt-20 h-full w-[100vw] mt-30'>
        <h1 className='font-extrabold text-5xl'>Skills</h1>
        <div className='flex flex-wrap md:flex-nowrap md:justify-between justify-center items-center h-auto md:h-[80%] w-[95vw] p-2 md:p-5 gap-5 md:mt-20 md:mb-30'>
            <div className='flex flex-wrap p-2 w-auto gap-5 justify-center'>
                <h1 className='mb-14 font-extrabold text-center w-[100%] '>Programming Languages and Tools</h1>
                <div className='flex p-2 w-[20%] gap-5 justify-center'>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>C</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>C++</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Python</h1> 
                    </div>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>JavaScript</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Git</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Github</h1>
                    </div>
                </div>
            </div>
            <div className='flex flex-wrap p-2 w-auto gap-5 justify-center'>
                <h1 className='mb-14 font-extrabold text-center w-[100%] '>Web Developement</h1>
                <div className='flex p-2 w-[20%] gap-5 justify-center'>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>HTML</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>CSS</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Tailwind</h1> 
                    </div>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>React</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Node</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Express</h1>
                    </div>
                </div>
            </div>
            <div className='flex flex-wrap p-2 w-auto gap-5 justify-center'>
                <h1 className='mb-14 font-extrabold text-center w-[100%] '>Data Science and Machine Learning</h1>
                <div className='flex p-2 w-[20%] gap-5 justify-center'>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Numpy</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Pandas</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>MatplotLib</h1> 
                    </div>
                    <div>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>Seaborn</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>ScikitLearn</h1>
                        <h1 className='bg-cyan-200 text-black font-extrabold rounded-xl p-2 hover:cursor-pointer hover:scale-110 text-center mb-2'>ML</h1>
                    </div>
                </div>
            </div>
        </div>
     </div>
  )
}

export default Skills