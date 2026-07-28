import React, { useState } from 'react';

const Counter = () => {
  const [inputVal, setInputVal]= useState("")
  const [count,setCount]=useState(0)
  const Decrement =()=>{
    setCount(count -1)
    
  }
  const Increment =()=>{
    setCount(count +1)
  }
  const [count1,setCount1]=useState(0)
  const Decrement1 =()=>{
    setCount1(count1 -5)
    
  }
  const Increment1 =()=>{
      setCount1(count1 +5)
  }
  const incrementCounter=()=>{
    const value = Number(inputVal)
    setCount(count+value)
    setInputVal("")
  }


  return (
    <div>
      <button onClick={Decrement}>Decrement</button>
      <span>{count}</span>
      <button onClick={Increment}>Increment</button>
      <br />
      <button onClick={Decrement1}>Decrement</button>
      <span>{count1}</span>
      <button onClick={Increment1} disabled ={count1==20}>Increment</button>
      <br />
      <br />
      <div>
        <input type="number" value={inputVal} placeholder='Enter a number' onChange={(e)=>setInputVal(e.target.value)} />
        <button onClick={incrementCounter}>Increment</button>
        <br />
      <span>{count}</span>
      </div>
    </div>
  );
};

export default Counter;