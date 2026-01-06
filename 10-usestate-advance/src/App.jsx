import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState({user:'Jivan', age:24})
  const [arr, setArr] = useState([10,20,30])

  const btnClicked = () => {
    // const newNum = {...num};
    // newNum.user = 'Raju'
    // newNum.age = 25
    // setNum(newNum) 

    // another function to update value directly i.e short method
    setNum(prev=> ({...prev,age:30}))


    const updateArr = [...arr]
    updateArr.push(50)
    setArr(updateArr)
  }

  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>Click</button>
      <h1>{arr}</h1>
    </div>
  )
}

export default App