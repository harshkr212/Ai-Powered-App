"use client"
import { signIn } from 'next-auth/react';
import { redirect, useRouter } from 'next/navigation';
import React, { useState } from 'react'

const page = () => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const router=useRouter();
    const handleSubmit=async(e:React.FormEvent)=>{
        e.preventDefault();

        if(!email || !password){
            alert("Please fill in all fields");
            return;
        }   
        try{
            const response=await signIn("credentials",{
                email,
                password,
                redirect:false,
            })
            if(response?.error){
                console.error("Login error:",response.error);
            }
            else{
                router.push("/"); // Redirect to home page on successful login
            }

        }
        catch(error){
            console.error("Error during login:",error);
            alert(error instanceof Error ? error.message : "An unexpected error occurred");
        }
    }
  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
            <button type='submit'>Login</button>
        </form>
        <div>Don't have an account? <button onClick={()=>{
            router.push("/register")
        }}>Register</button></div>
      
    </div>
  )
}

export default page
