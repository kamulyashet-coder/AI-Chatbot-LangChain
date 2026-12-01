"use client"
import {useState} from "react";
import Navbar from "@/components/Navbar";
import UserDetails from "@/components/UserDetails";
export default function Home() {
  const [name,setName]=useState("srinivas");
  return(
    <>
    <h1>Welcome to the Home Page</h1>
       <p>This is the content of the home page.</p>
       <Navbar/>
       <UserDetails/>   
    </>
       
  )
  
     
    
}