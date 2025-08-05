import React from 'react'

const About = () => {
  return (
    <div id='about' className='flex flex-wrap justify-center bg-black pt-20 h-full w-full mt-20'>
        <h1 className='font-extrabold text-5xl'>About Me</h1>
        <p className='text-2xl w-[90%] md:text-3xl p-5 m-5 mt-15 font-semibold text-center space-y-4 bg-blue-400 rounded-xl hover:scale-105'>I am a Computer Science undergraduate at PES University , Banglore (Batch of 2022-2026),with a strong foundation in full-stack development using the MERN stack.. My interests extend to Machine Learning, Artificial Intelligence,Data Structures & Algorithms and Operating Systems.I'm focused on getting better at programming and building useful things.</p>
        <p className='text-xl w-[90%] md:text-3xl p-5 m-5 mt-10 font-semibold text-center space-y-4 bg-blue-400 rounded-xl hover:scale-105'>
        I thrive in collaborative environments as both a thoughtful listener and clear communicator. My strength lies in bridging technical solutions with team dynamics, ensuring ideas flow as smoothly as the code I write.
        Passion fuels the late nights , consistency builds the future. I embrace the journey of growth—committing not just to writing lines of code, but to crafting solutions that matter, one iteration at a time.
        </p>
    </div>
  )
}

export default About
