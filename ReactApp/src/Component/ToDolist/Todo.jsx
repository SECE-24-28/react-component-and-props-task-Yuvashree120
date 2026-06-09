import { useState } from "react"

export default function Todo(){
    const[task,setTask]=useState("");
    const[todo,setTodo]=useState([]);
    function handle(){
        setTodo([...todo,task]);
        setTask(" ");
       
    }
    return(
        <div>
          <input value={task} onChange={(e)=>setTask(e.target.value)} />   
          <button onClick={handle}>add</button>
          <ul>
            {
                todo.map((task,index)=>{
                    return <li key={index}>{task}</li>
                })
            }
          </ul>
          
        </div>
    )
}