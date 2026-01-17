import { useState } from "react";

import React from "react";

function App() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);
  function submithandler(e) {
    e.preventDefault();
    const copytask = [...task];
    copytask.push({ title, details });
    setTask(copytask);
    console.log(copytask);
    setTitle("");

    setDetails("");
  }
  const Deletenoted = (index) => {
    const copytask = [...task];
    copytask.splice(index, 1);
    setTask(copytask);
    console.log("delelte ");
  };

  return (
    <div className="h-screen lg:flex flex-row bg-black text-white">
      <form
        onSubmit={submithandler}
        className="flex gap-4 p-10 lg:w-1/2  flex-col items-start">
        <h1 className="text-4xl font-bold"> add notes</h1>
        <input
          type="text"
          placeholder=" enter notes"
          className=" px-5 w-full font-medium py-2 border-2  outline-none rounded "
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          name=""
          id=""
          placeholder="write details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className=" px-5 w-full font-medium h-32 py-2 flex item-start flex-row border-4 outline-none rounded "></textarea>
        <button className="bg-white active:bg-amber-300 font-medium w-full outline-none text-black border-2 rounded px-5 py-2">
          add note
        </button>
      </form>
      <div className="flex lg:w-1/2 gap-10 flex-wrap p-10 overflow-auto">
        <h1 className="text-3xl font-bold">your notes</h1>
        <div className="flex flex-wrap  items-start justify-start gap-5 mt-6 h-full overflow-auto">
          {task.map((item, index) => {
            return (
              <div
                key={index}
                className="h-52 w-40 rounded-2xl text-black p-10 bg-cover bg-[url('data:image/png;base64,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')]">
                <h2 className="text-black font-bold">{item.title}</h2>
                <p className="text-black">{item.details}</p>
                <button
                  onClick={()=>{Deletenoted(index)}}
                  className="text-white active:scale-95 bg-red-600 w-full cursor-pointer py-1 text-xs  rounded font-bold">
                  delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
