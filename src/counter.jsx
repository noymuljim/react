import { useState } from "react"

export default function Counter(){
    //state, 1 ta array er moddhe 2 ta value dey
    const [count,setCount]= useState(0);


    const handleAdd=()=>{
        //setCount(4)
        const newCount=count+1
        setCount(newCount)
    }

    const counterStyle={
        border: '2px solid red',
        width:'300px'
    }
    return(
        <div style={counterStyle}>
            <h3>counter: {count}  </h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}