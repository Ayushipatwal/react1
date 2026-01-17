// import { useEffect } from 'react'
// import{ useState } from 'react'
// import React from 'react'
// import './App.css'

// function App() {
  
// const [num, setNum] = useState(0)
// const [num2, setNum2] = useState(100)

//   useEffect(function (){
//     console.log(" iam use effect....")
    
//   },[num2])

//   return (
//     <div>
      
//     <h2>{num}</h2>
// <h2>{num2}</h2>
//       <button onClick={()=>{
// setNum(num+1)


//       }}
//       onDoubleClick={()=>{
// setNum2(num2+10)
//       }}>SUBMIT</button>
//     </div>
//   )
// }

// export default App

import { useEffect } from "react";
import { useState } from "react";
import React from "react";
 

const App=()=>{
  const [a, setA] = useState(0)
  const [b, setB] = useState(100)
function Achanging(){
  console.log("A is CHANEGING")
}
  
function Bchanging(){
  console.log("b is CHANEGING")
}

useEffect(function(){
 
console.log("use is running....")
},[a])


  return (
<div>
  <h2>i am {a}</h2>
  <h2>i am {b}</h2>
  <button onMouseUp={() =>{
setA(a+7)
  }} onMouseEnter={()=>
  {
    setB(b+3)
  }
  }>CLICK </button>
</div>
  )
}

export default App;







