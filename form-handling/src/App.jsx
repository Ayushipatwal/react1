import React from "react";
// import { useState } from "react";

function App() {
  // const [title, setTitle] = useState('');
  function submithandler() {
    // e.preventDefault();
    console.log("form sunmitted by" );
    // setTitle('');
  }

  return (
    <>
      <form onSubmit={submithandler}>
      <input type="text"  placeholder="enter your name"/>
      
      <button>Submit</button>
    </form>
      {/* <form onSubmit={submithandler}>
        <input
          type="text"
          placeholder="enteryour name"
          value={title}
          onChange={(e)=>{
  
            setTitle(e.target.value);
          }
        }
        />
        <button>sunmit</button>
      </form> */}
    </>
  );
}

export default App;
