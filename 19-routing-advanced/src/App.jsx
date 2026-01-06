import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Navbar2 from './components/Navbar2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
        <Navbar/>
        <Navbar2/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/courses' element={<Courses/>}/>
            {/* // dynamic routing = using '/:id' */}
            <Route path='/courses/:courseId' element={<CourseDetail/>}/> 
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/product' element={<Product/>}>
              <Route path='men' element={<Men/>}/>
              <Route path='women' element={<Women/>}/>
              <Route path='kid' element={<Kids/>}/>
            </Route>
            <Route path='*' element={<NotFound/>}/>
          </Routes>
        <Footer/>
    </div>
  )
}

export default App

