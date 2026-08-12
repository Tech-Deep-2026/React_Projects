import { useState } from "react"

const Counter = ()=>{
    const [count, setCount]= useState(0);

    const startTimer = ()=>{
        // setInterval(()=>{
        //      console.log(count+1);
        //     return setCount(count+1);
        // }, 500);
    };
   

    return (
        <div className="py-14">
            <p>Count: {count}</p>
            <button onClick={startTimer}>
                Start Timer
            </button>
        </div>
    )
}

export default Counter;