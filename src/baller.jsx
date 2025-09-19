import { useState } from "react"

export default function Baller(){
    const [ball,setBall] = useState(0);

    const ballCount=()=>{
        const updatedball=ball+1;
        setBall(updatedball)
    }


   
    return(
        <div>
            <h2>Baller Score</h2>
            {
                ball>=6 && <p>over done</p>
            }
            <h3>total ball:{ball}</h3>
            <button onClick={ballCount}>Ball</button>

        </div>
    )
}