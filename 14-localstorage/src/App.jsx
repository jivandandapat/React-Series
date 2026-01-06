import React from 'react'

const App = () => {

  // localStorage.clear()
  // sessionStorage.clear()
  localStorage.setItem('age', '18')
  const user = localStorage.getItem('user')
  const age = localStorage.getItem('age')
  console.log(user, age);

  localStorage.removeItem('user')

  const user1 = {
    username: 'Jivan Dandapat',
    age: 24,
    city: 'Jamshedpur'
  }
  localStorage.setItem('user1', JSON.stringify(user1)) // convert object into string form
  const user2 = JSON.parse(localStorage.getItem('user')) // convert string into object form
  console.log(user1);
  console.log(user2);
  
  
 
  
  
  return (
    <div>App</div>
  )
}

export default App