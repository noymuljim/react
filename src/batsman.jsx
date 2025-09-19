import { useState } from "react"

export default function Batsman(){
    const [runs, setRun] = useState(0)
    const[sixs, setSixs]= useState(0)

    const handleSingle=()=>{
        const updatedRuns=runs+1;
        setRun(updatedRuns)
    }

    const handleSix=()=>{
        const updatedRuns=runs+6;
        const updatedSixs=sixs+1;
        setSixs(updatedSixs)
        setRun(updatedRuns)
    }
    

    return(
        <div>
            <h3>player: Bangla</h3>
            <p>six:{sixs}</p>
            {
                runs>50 && <p>your score is 50</p>
            }
            <h1>score:{runs}</h1>
            <button onClick={handleSingle}>single</button>
            <button>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}