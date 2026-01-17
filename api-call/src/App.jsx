import React from 'react'
import axios from 'axios'
import './App.css'
import { useState } from 'react'

function App() {
 const [data, setdata] = useState([])
//  async function getdata(){
//   const  response= await fetch('https://jsonplaceholder.typicode.com/todos/1')
//    const data= await response.json() 
//   console.log("hlo i am get gata")
 
//   // console.log(response)
//   console.log(data)

// }
const getdata = async()=>{
const response = await axios.get('https://picsum.photos/v2/list')
setdata(response.data)
}
  return (
    <>
    
      <button onClick={getdata} className='px-10 m-10'>SUBMOIT</button>
      {data.map(function(elem ,index){
        return <h3>helo{index}</h3>
      })}
    </>
  )
}

export default App
