import React, { useRef , useState } from 'react'

const Contact = () => {

    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [message, setmessage] = useState('');

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "66429799-5e10-41bc-987d-b68ddee29739");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        body: json
        }).then((res) => res.json());

        if (res.success) {
        console.log("Success", res);
        }

        alert('Message Sent');

        setname('');
        setemail('');
        setmessage('');
  };

  return (
    <div id='contact' className='flex flex-wrap justify-center items-center h-auto w-full mt-25 bg-black'>
        <h1 className='font-extrabold text-5xl w-full text-center pt-5'>Contact me</h1>
        <form onSubmit={onSubmit} className='flex flex-wrap justify-center h-[70vh] md:w-[40vw] p-2 mt-15 mb-5'>
            <div className='h-[20%] w-[60%] p-2'>
                <label className='w-full font-extrabold'>Full Name : </label>
                <input className='h-[40%] w-full text-black bg-white p-2 mt-4 rounded-[4px] font-semibold hover:scale-102' type="text" name='name' placeholder='Enter your name' onChange={(e)=>{setname(e.target.value)}} value={name} required/>
            </div>
            <div className='h-[20%] w-[60%] p-2'>
                <label className='w-full font-extrabold'>Email address</label>
                <input className='h-[40%] w-full text-black bg-white p-2 mt-4 rounded-[4px] font-semibold' type="email" name='email' placeholder='Enter your email' onChange={(e)=>{setemail(e.target.value)}} value={email} required/>
            </div>
            <div className='h-[40%] w-[60%] p-2'>
                <label className='w-full font-extrabold'>Your message</label>
                <textarea className='h-[70%] w-full text-black bg-white p-2 mt-4 rounded-[4px] font-semibold' type='text' name='message' placeholder='Enter your message' onChange={(e)=>{setmessage(e.target.value)}} value={message} required></textarea>
            </div>
            <div className='flex justify-center items-center w-[60%]'>
                <button className='w-auto h-auto bg-blue-400 p-2 rounded-xl hover:scale-110 hover:cursor-pointer font-bold' type='submit'>Send Message</button>
            </div>
        </form>
    </div>
  )
}

export default Contact