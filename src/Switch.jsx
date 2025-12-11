import React,{useState} from "react";
 function  Switch(){
     const [dark,SetDark]=useState(false)
      const switchtheam=()=>{
        SetDark(!dark)
      }
      return(
        <div
         style={{
            backgroundColor:dark? "black":"white",
            color:dark?"white":"black",
            height:"100vh",
            padding:"20 px",
            textAlign:"center"
         }}
         >
            <h>{dark? "Dark Mode":"Light Mode"}</h>
            <button  onClick={switchtheam}> click </button>
        </div>

      )
 }
 export default Switch

     
 