import React, { useState } from 'react'

const App = () => {
// two way binding
  const [title, setTitle] = useState('Jivan Dandapat')

  const submitHandler=(e) => {
    e.preventDefault()
    console.log('Form Submitted by', title);
    setTitle('')
    
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input 
        type="text" 
        placeholder='Enter your name' 
        value= {title}
        onChange={(e) => {
          setTitle(e.target.value);
          
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App

