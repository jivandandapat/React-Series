import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  const user = 'Jivan'
  const age = 24

  return (
    <div>
  
      {/* <h1>Hello, Guys I am {user}</h1>
      <h2>and i am {age} year old</h2> */}

      <Navbar/>
      <Navbar/>
      <Card/>
      <Card/>
      
    </div>
  )
}

export default App