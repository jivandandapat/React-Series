import React, { useState } from 'react'
// import { createIcons, trash } from 'lucide';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler=(e) => {
    e.preventDefault()

    // data likha fir add kiya fir blank ho jayega or new data store ho jayega
    const CopyTask = [...task];
    CopyTask.push({title, details})
    setTask(CopyTask)
    
    setTitle('')
    setDetails('')
    
  }

  // Delete note function
    const deleteHandler = (index) => {
    const updatedTasks = task.filter((_, i) => i !== index)
    setTask(updatedTasks)
  }


  return (
    <div className='min-h-screen lg:flex  bg-black text-white'>

      <form onSubmit={(e)=> {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>

{/* Input for Heading */}
          <input 
            type="text" 
            placeholder='Enter Notes Heading'
            className='px-5 w-full py-2 font-medium border-2 outline-none rounded '
            value={title}
            onChange={(e)=> {
              setTitle(e.target.value)
            }}
          />

{/* Details on Heading */}
          <textarea 
            type="text"
            className='px-5 w-full h-32 py-2 font-medium flex items-start flex-row border-2 outline-none rounded '
            placeholder='Write Details here'
            value={details}
            onChange={(e)=> {
              setDetails(e.target.value)
            }}
          />

          <button 
            className='bg-white cursor-pointer active:bg-gray-300 w-full font-medium outline-none text-black px-5 py-2 rounded'
            >
            Add Note
          </button>

      </form>
      <div className='lg:border-l lg:w-1/2 p-10 '>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-center gap-5 mt-5 h-[80vh] overflow-auto scrollbar-hide'>
          {task.map(function(elem, idx) {

            return <div key={idx} className='relative h-52 bg-cover w-40 rounded-xl px-4 pr-8 py-8 text-black bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
              <h2 
              className='absolute top-8 right-2 cursor-pointer'
              onClick={() => deleteHandler(idx)}
              >
                <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="red" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="lucide lucide-trash-icon lucide-trash"
                ><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></h2>
              <h3 className='mt-0.5 leading-tight text-lg font-bold wrap-break-word'>
                {elem.title}
              </h3>
              <p className='mt-5 leading-tight text-sm font-medium text-gray-500 wrap-break-word overflow-y-auto max-h-24 scrollbar-hide'>
                {elem.details}
              </p>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App