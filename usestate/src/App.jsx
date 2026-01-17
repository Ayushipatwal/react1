
import React,{ useState } from 'react'
import './App.css'

// function App() {

//   return (
//     <>
//       <div>
//         <input onChange={(elem)=>{
//  console.log(elem.target.value)
//         }}         type="text" />
//       </div>
      
//     </>
    
//   )
// }



const App=()=>{
  const [num, setnum] = useState(10)
  function increase(){
    setnum(num+1);
  }
  function decrease(){
    setnum(num-1);
  }
  function jumpby5(){
    setnum(num+5);
  }
  return(
    <>
    <h2>{setnum}</h2>
    <h2>{num}</h2>

    <button onClick={increase}>increase </button>
    <button onClick={decrease}>decrease</button>
    <button onClick={jumpby5}> jumpby5</button>
    </>
  )
}

export default App
