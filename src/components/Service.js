import React from 'react'
import "./service.css"
import { useState, } from 'react';


const Service = () => {

   const [name, setName] = useState("johnbull");

   const[course, setCourse] = useState("Product Design");

   const[age, setAge] = useState("22");

   const[status, setStatus] = useState("learning react");

  return (
    <div>
         <h1>This is the Service page</h1>
         <p>Name; {name}</p>
         <p>course: {course}</p>
         <p>Age: {age}</p>
         <p>Status: {status}</p>
    </div>
  )
}

export default Service
