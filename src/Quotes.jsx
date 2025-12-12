import React,{useState,useEffect} from "react";
 function Quotes(){
    const[quotes,setQoutes]=useState([])
     useEffect(()=>{
          fetch("https://dummyjson.com/quotes")
          .then((res)=>res.json())
          .then((data)=>{
                setQoutes(data. quotes.slice(0,10))
          })
          .catch((err)=>console.log(err));

             },[])

              return(
                <div>
                  <h2>first 10 quotes</h2>
                  {quotes.map((quote,index)=>(
                        <p key={index}>{quote.quote}</p>

                  ))}
                </div>
              )
 }
  export default Quotes