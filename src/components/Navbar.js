import React, { useState, useEffect } from 'react';
import './navbar.css';


const Navbar = () => {
    
    const [currentTime, setCurrentTime] = useState(new Date());
    const [refreshCount, setRefreshCount] = useState(0);

 
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
            setRefreshCount(prev => prev + 1);
        }, 1000);

      
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="navbar">
            <h1>This is the Navbar page</h1>
            
            <div className="timer-box">
                <p><strong>Date:</strong> {currentTime.toLocaleDateString()}</p>
                <p><strong>Time:</strong> {currentTime.toLocaleTimeString()}</p>
                <p><strong>Refreshed:</strong> {refreshCount} times</p>
            </div>
        </div>
    );
};

export default Navbar;