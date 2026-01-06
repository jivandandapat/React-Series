import axios from 'axios'
import { useState } from 'react';

const App = () => {

  // async function getData() {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   console.log(response); 
  // }

  // using fetch to call api
  // const getData = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   const data = await response.json()
  //   console.log(data);
  // }


  // using axios to call api
  // const getData = async () => {
  //   const response = await axios.get('https://jsonplaceholder.typicode.com/users')
  //   console.log(response.data);
    
  // }


  // data ko function ke thourgh pass kr rha hu using api
  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
  }


  return (
    <div>
      <button onClick={getData}>Get Data</button>

{/* api ke through data ko call kr liya */}
      <div>
        {data.map((elem, idx) => (
          <h3 key={idx}>Hello, {elem.author}</h3>
        ))}
      </div>
    </div>
  )
}

export default App