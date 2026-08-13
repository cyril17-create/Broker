import React from 'react'
import "./portfolio.css"
import { useState, useEffect } from 'react';

const Porfolio = () => {


  const [count, setCount] = useState(0);

  const [name, setName] = useState("Divine");


  useEffect(() => {
    console.log("Component mounted or updated");
  }, [count, name]);

  return (
    <div>
         <h1>This is the Portfolio page</h1>
         
         <p>Name; {name}</p>
         <button onClick={() => setName("Serome")}>Change name</button>
         <button onClick={() => setName("Divine")}>Reset name</button>
    

         <p>Count: {count}</p>
         <button onClick={() => setCount(count + 1)}>Increment</button>
         <button onClick={() => setCount(count - 1)}>Decrement</button>
         <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default Porfolio
