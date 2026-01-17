import React from 'react'
import { useParams } from 'react-router-dom'
const Coursesdetail = () => {

const params=useParams()
    console.log(params)
    



  return (
    <div><h1>{params.id}Coursesdetail</h1></div>
  )
}

export default Coursesdetail