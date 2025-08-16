import React, { useState } from "react";
function App(){
const[todo,settodo]=useState("")
const[values,setvalues]=useState([])
let addtask=()=>{if(todo.trim()==="")return; setvalues([...values,todo]);settodo("")}
let deltask =(index)=>{setvalues(values.filter((_,i)=>i!==index))}

    return(
        <>
        <div> <input type="text" value={todo} onChange={(e)=>settodo(e.target.value)}/><button onClick={addtask}>add</button></div> 
        <ul>{values.map((ele,index)=> <li key={index}>{ele} <button onClick={()=>deltask(index)}>delete</button> </li> )}</ul>       
        </>
    )
}

export default App;