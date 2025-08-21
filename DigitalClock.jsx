import React, { useEffect, useState } from 'react'

const DigitalClock = () => {
    const [time, settime] = useState(new Date());
    useEffect(()=>{
        const intervalId=setInterval(()=>{
            settime(new Date());
        },1000);
        return()=>{
            clearInterval(intervalId);
        }
    },[])
    function formatTime(){
        let hours=time.getHours();
        const minuites=time.getMinutes();
        const second=time.getSeconds();

        return `${hours}:${minuites}:${second}`
    }
  return (
    <div className='clock-container'>
        <div className='clock'>
            <span>{formatTime()}</span>
        </div>

    </div>
  )
}

export default DigitalClock