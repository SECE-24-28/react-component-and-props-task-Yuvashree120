import {useState} from 'react';
export default function EventHandling(){
   const[text,setText] = useState("Hello");
   function handleChange(event){
    setText(event.target.value);
   }
    return (
        <div>
            <input onChange={handleChange}
            type="text"
            placeholder="Enter your name"/>
            <h1>{text}</h1>
        </div>
    );
}