import  React from 'react';
import { useState } from 'react';
const Login = ({handlelogin})=>{
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const submithandler=(e)=>{
        e.preventDefault();
        handlelogin(email,password);
        setEmail("");
        setPassword("");
    }
    return(
        <div className='flex items-center justify-center h-screen w-screen'>
             <div className='border-2 border-emerald-600 p-20 rounded-xl'>
                 <form onSubmit={(e)=>{
                    submithandler(e);
                 }}
                 className='flex flex-col items-center justify-center'>
                     <input 
                     value={email}
                     onChange={(e)=>{
                        setEmail(e.target.value)
                     }}
                     required
                            className="outline-none bg-transparent border-2 border-emerald-600 text-white py-3 px-5 rounded-full placeholder:text-white placeholder:font-bold mb-4"
                            type="email"
                            placeholder="Enter your email"
                            />

                    <input 
                        value={password}
                        onChange={(e)=>{
                            setPassword(e.target.value)
                        }}
                        required
                        className="outline-none bg-transparent border-2 border-emerald-600 text-white py-3 px-5 rounded-full placeholder:text-white placeholder:font-bold mb-4"
                        type="password"
                        placeholder="Enter your password"
                        />
                    <button className="bg-emerald-600 text-white py-3 px-5 rounded-full hover:bg-emerald-700">Login</button>    
                 </form>
             </div>
        </div>
    )
}
export default Login;
