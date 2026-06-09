import {useState} from 'react';
export default function TextPass(){
    const[showPassword,setPassword] = useState(false);
    function ToggleChange(){
        setPassword(!showPassword);
    }
    return(
        <div>
            <input type={showPassword ? "password" : "text"} />
            <button onClick={ToggleChange}>
                {showPassword ? "Hide" : "Show"} 
            </button>
        </div>
    );
}