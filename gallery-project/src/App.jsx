import React, { useEffect } from "react";
import axios from "axios";
import Card from "./component/Card";
import { useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1)
  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=4"`
    );
    setData(response.data);
    // console.log(response.data);
  };

  useEffect(function () {
    getdata();
  } ,[index]);

  let printdata = <h3 className="text-grey text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading</h3>
  if (data.length > 0) {
    printdata = data.map((elem, idx) => {
      return (
        <div key={idx}>
         <Card elem ={elem}/>
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto h-screen w-screen text-white">
      <h1 className="fixed text text-blue-600 bg-red-600 text-4xl">{index}</h1>
      {/*  agrhume without click  krke get data chaiye toh alag method use hoga button ko cooent krna hoga or use effect se se geta ho jaygaa */}
      {/* <button
        className="bg-green-600 mb-3 px-4  py-2 rounded active:scale-95"
        onClick={getdata}>
        get data
      </button> */}
      <div className="flex flex-wrap gap-4 p-2 text-center">{printdata}</div>
      <div className="flex justify-center items-center gap-6 p-4">
        <button 
        style={{opacity: index== 1 ? 0.6 : 1 }}
        className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        onClick={()=>{
          if(index>1){
          setIndex(index-1)
          setData([])
        }}
      }>
          prev
        </button>
        <h1>
          page:{index} </h1>
        <button className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={()=>{
          setIndex(index+1)
          setData([])
        }}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
