import React, { useState } from "react";

function Evenodd() {
  const [num, setNum] = useState("");
  
  return (
    <div>
        <h1>counter app </h1>
      <input 
        type="number" 
        onChange={(e) => setNum(e.target.value)} 
        placeholder="Enter number"
      />

      <h2>
        {num === "" ? "" : num % 2 === 0 ? "Even" : "Odd"}
      </h2>
    </div>
  );
}

export default Evenodd;
