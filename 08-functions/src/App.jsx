import React from 'react'

const App = () => {

  // functions
  function btnClicked() {
    console.log('button is clicked');
    
  }

  function mouseEnter() {
    console.log('Mouse Entered');
    
  }

  function inputChanging() {
    console.log('User is Typing');
  }

  const pageScrolling = (elem)=>{
    console.log('page scrolling...',elem);
  }


  return (
    <div>
      <h1>Hello, Coder</h1>

{/* on mouse enter count increse */}
      <div>
        <button onMouseEnter={mouseEnter} onClick={btnClicked}>Click here</button>
        <button onClick={function(){
        console.log("Explore this");
        }}>Explore this</button>
      </div>


{/* on Change function / om click funtion work */}
      <div>
        <input onChange={inputChanging} onClick={() => {
          console.log('Clicked on Input');
          
        }} type="text" placeholder='Enter Name' />
      </div>


{/* parameter pass */}
        <div>
          <input
          onChange={function (elem) {
            console.log(elem.target.value);
            
          }} type="text" placeholder='Employee Name' />
        </div>


        {/* on mouse move functions */}
        <div onMouseMove={()=> {
          console.log('Mouse is moving inside the box');
          
        }} className='box'>
        </div>


{/* on scroll(onWheel()) function */}
{/* deltaY - mouse ka scrolling speed show krta hai in y axis */}
        <div onWheel={(elem)=> {
          console.log(elem.deltaY);
          
        }}>
          <div className='page1'></div>
          <div className='page2'></div>
          <div className='page3'></div>
        </div>

    </div>
    
  )
}

export default App