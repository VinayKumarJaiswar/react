import { useState } from 'react'

function Comment(){

    const [ count , setCount]=useState(0);
    return <>
    <h1>hello comment </h1>
    <h2>{count}</h2>
    <button onClick={() => setCount(count - 1)}>decrement </button>
    <button onClick={() => setCount(count + 1)}>increment </button>
    
    </>
}

export default Comment ;