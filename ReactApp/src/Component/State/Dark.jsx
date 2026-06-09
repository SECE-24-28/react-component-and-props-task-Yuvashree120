import React, { useState } from 'react';
export default function Dark(){
    const [dark,SetDark]=useState(false);
    function ThemeChange(){
        SetDark(!dark);
    }
    return(
        <div
        style={{backgroundColor:dark ? "black" : "white",
        color:dark ? "white" : "black",
        height :"100vh"
        }}>
        
        <h1>{dark ? "Dark" : "Light"}</h1>
        <button onClick={ThemeChange}> ThemeChange</button>

        </div>
    );  
}