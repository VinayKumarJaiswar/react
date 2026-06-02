import './App.css'
import { useState } from "react";

function God(){

 const [name , setName]=useState('');

    return <>
    <div class="Gform" >
        <input
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="Enter your name"
            />
    </div>
    <p>hello ,{name||'Strangers'}!</p>
    
    </>
}

export default God ;