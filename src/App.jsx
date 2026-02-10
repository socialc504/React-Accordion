import React, { useCallback, useState } from "react";
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi";
import questions from "./Data";
import Child from "./Child";
import Practice from "./Practice";

function App() {
  const [clicked, setClicked] = useState(null);

  const handleClick = useCallback((idx) => {
    // If the same question is clicked again, close it
    console.log(idx);
    if (clicked === idx) {
      setClicked(null);
    } else {
      setClicked(idx);
    }
  }, [clicked])

  return (

    <main className="w-full min-h-screen h-auto space-y-7 bg-black flex flex-col justify-center items-center text-white">
      {/* <Practice /> */}
      <div className="flex w-1/2 flex-col gap-5">
        {
        questions.map((ele, idx) => (
          <div key={idx}>
            <h1
              onClick={() => handleClick(idx)}
              className="text-2xl cursor-pointer flex items-center gap-3 font-semibold"
            >
              <button className="text-2xl">
                {clicked === idx ? <HiOutlineMinus /> : <HiOutlinePlus />}
              </button>
              {ele.title}
            </h1>
            {clicked === idx && (
              <p className="text-gray-400 mt-2">{ele.info}</p>
            )}
          </div>
        ))
        }
      </div>

      <Child fn={handleClick} />
    </main>
  );
}

export default App;

// const Child = React.memo(({ fn }) => {
//   console.log('child is rendered');
//   return (
//     <button onClick={fn}>
//       Click
//     </button>
//   )
// })