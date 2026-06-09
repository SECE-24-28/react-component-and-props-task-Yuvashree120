import {useState} from "react";
export default function StateExample(){
    const [count, setCount] = useState(0);
    function changeCount(){
        setCount(count + 1);
    }
    return(
        <div>
            <h1>Hello guys!</h1>
            <h2>counter  {count}</h2>
            <button onClick={changeCount}>
                button
            </button>
        </div>
    )

}