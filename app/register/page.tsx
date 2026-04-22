"use client"
import { useRouter } from 'next/navigation';
import React,{useState} from 'react'

const page = () => {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [confirmpassword,setConfirmpassword]=useState("");
  // this is for navigation after successful registration
  const router=useRouter();
  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();
    if(password!==confirmpassword){
      alert("Passwords do not match");
      return;
    }
    try{
      const response=await fetch("/api/auth/register",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({email,password})

    });

    const data=await response.json();
    if(!response.ok){
      throw new Error(data.error || "Registration failed");
    }
    // Registration successful, navigate to login page
    router.push("/login");
  }
  catch(error){
    console.error("Error during registration:",error);
    alert(error instanceof Error ? error.message : "An unexpected error occurred");
  }
  }
  return (
    <div>
   <h1>Register</h1>
   <form onSubmit={handleSubmit}>
    <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
    <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
    <input type="password" placeholder='Confirm Password' value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} required/>
    <button type='submit'>Register</button>
   </form>
   <div>Already have an account? <a href="/login">Login</a></div>
    </div>
  )
}

export default page
