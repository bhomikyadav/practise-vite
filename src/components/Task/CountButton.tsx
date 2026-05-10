import React,{useState} from 'react'

type Props = {}

const CountButton = ({}: Props) => {
const [count, setCount] =useState(0);
const incrementCount =()=>{
    setCount(count+1);
}
const decrementCount = ( )=>{
    setCount(count-1);
}

  return (
    <div><h1>
        {count}</h1>
        
        <button className="btn btn-primary" type="submit" onClick={incrementCount}>increment</button>
        <button className="btn btn-primary" type="submit" onClick={decrementCount}>decrement</button></div>
  )
}



export default CountButton;