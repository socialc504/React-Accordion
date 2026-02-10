import React, { useCallback, useState } from 'react'
import questions from './Data'
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi";

export default function Practice() {

  const [clicked, setClicked] = useState(null)

  const handleClick = useCallback((indx) => {
    console.log(indx);
    
    if(clicked == indx) {
      setClicked(null)
    }
    else{
      setClicked(indx)
    }
  }, [clicked])
  return (
    
    <div className="flex w-1/2 flex-col gap-5">
      {
        questions.map((question, idx) => (
          <div>

          <div className='flex'>
              <button className="text-2xl">{clicked=== idx ? <HiOutlineMinus />: <HiOutlinePlus />}</button>
            <h1 onClick={() => handleClick(idx)} className="text-2xl cursor-pointer flex items-center gap-3 font-semibold">
              {question.title}
            </h1>

          </div>
            <p className="text-gray-400 mt-2">{clicked === idx && (question.info)}</p>
          </div>
        ))
      }
    <Child fn={handleClick}/>
    </div>
  )
}

const Child = React.memo(({ fn }) => {
  console.log('child is rendered');
  return (
    <button onClick={fn}>
      Clickss
    </button>
  )
})