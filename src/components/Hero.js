import React from 'react'
// eslint-disable-next-line no-unused-vars
import { useState, useEffect } from 'react';


const Hero = (props) => {
  
 const [footballclub, setFootballClub] = useState("mancity");

 const [footballplayer, setFootballPlayer] = useState("haaland");

 const [footballstatus, setFootballStatus] = useState("active/fit");

  return (
    <div>
         <h1>This is the Hero page</h1>
         
         <p>Football Club: {footballclub}</p>
         <button onClick={() => setFootballClub("manutd")}>Change club</button>
         <button onClick={() => setFootballClub("mancity")}>Reset club</button>


         <p>Football Player: {footballplayer}</p>
         <button onClick={() => setFootballPlayer("haaland")}>Change player</button>
         <button onClick={() => setFootballPlayer("mbappe")}>Reset player</button>

         <p>Football Status: {footballstatus}</p>
         <button onClick={() => setFootballStatus("active/fit")}>Change status</button>
         <button onClick={() => setFootballStatus("injured")}>Reset status</button>

        <h2>{props.title}</h2>
        <h2>{props.description}</h2>
    </div>
  )
}

export default Hero
