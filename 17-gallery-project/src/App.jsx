import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'


const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
    setUserData(response.data)
  }

  useEffect(function() {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-300 text-xs font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>

  if(userData.length > 0) {
    printUserData = userData.map(function(elem, idx) {
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-amber-100  overflow-auto h-screen p-4 text-white'>
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-600">
          Image Gallery
        </h1>

        {/* <div className='flex h-[82%] flex-wrap gap-4 p-2'> */}
        <div className='grid grid-cols-7 gap-4 p-2'>

          {printUserData}
        </div>

        <div className='flex justify-center gap-6 items-center mt-6'>
          <button 
          style={{opacity: index == 1 ? 0.5:1}}
          onClick={()=> {
            if(index > 1) {
              setIndex(index-1)
              setUserData([])
            }
            
          }}
          className='bg-amber-400 text-black rounded text-sm active:scale-95 px-4 py-2 font-semibold cursor-pointer'>
            Prev
          </button>
          <h4 className='text-blue-500'>Page {index}</h4>
          <button 
          onClick={()=> {
            setIndex(index+1)
            setUserData([])
          }}
          className='bg-amber-400 text-black rounded text-sm active:scale-95 px-4 py-2 font-semibold cursor-pointer'>
            Next
          </button>
        </div>
    </div>
  )
}

export default App


// 9:14:21