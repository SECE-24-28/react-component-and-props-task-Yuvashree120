import {useState} from "react";
export default function Toggle(){
    const[change,setChange] = useState(false);
    function changeVar(){
        setChange(!change);
    }  
      return(
        <>
        <h1>{change ?"on":"off"}</h1>
        <button onClick={changeVar}> toggle</button>
        </>
    );
}