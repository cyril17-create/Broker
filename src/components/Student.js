import React from 'react'
import {useState, useEffect } from 'react'


const Student = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/student")
            .then((Response) => Response.json())
            .then((data) => {
            setStudents(data);
            })
            
            .catch((error) => {
            console.log("error:", error);
            });
    }, []);

  return (
    <div>
      <h1>Students</h1>
      {students.map((students) => (
        <div Key= {students.id}>
            <img src={Student.image} alt={Student.name}/>

            <h2>{students.age}</h2>

            <p>{students.course}</p>
        </div>
      ))}


      <h1>serome</h1>
      <h2>divine</h2>
    </div>
  )
}

export default Student
