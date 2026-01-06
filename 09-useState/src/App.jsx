import React, { useState } from 'react'

// const App = () => {
  
//   const [num, setNum] = useState(20);
//   const [username, setUsername] = useState('Jivan')
//   const [users, setUsers] = useState([10, 20, 30])

//   function changeNum() {
//     setNum(30)
//     setUsername('Jivan Dandapat')
//     setUsers([15, 25, 35])
//   }
//   return (
//     <div>
//       <h1>Value of num is {num} <br /> Name of user is {username} <br /> Value of array is{users}</h1>
//       <button onClick={changeNum}>Click</button>
//     </div>
//   )
// }

// export default App


const App = () => {


  const [num, setNum] = useState(0)
  const [bgColor, setBgColor] = useState("gainsboro")

  const getRandomColor= () => {
    const letters = "0123456789ABCDEF"
    let color = "#"
    for(let i=0; i<6; i++) {
      color+= letters[Math.floor(Math.random() * 16)]
    }
    return color
  };
  
  function increaseNum () {
    setNum(num+1)
    setBgColor(getRandomColor())
  }

  function decreaseNum () {
    setNum(num-1)
    setBgColor(getRandomColor())
  }

  function jump5Num () {
    setNum(num+5)
    setBgColor(getRandomColor())
  }

  return (
    <div>
      <h1 style={{backgroundColor: bgColor}}>{num}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={jump5Num}>Increase by 5</button>
    </div>
  )
}

export default App