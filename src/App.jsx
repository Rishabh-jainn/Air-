import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import Contact from './components/Contact'
import About from './components/About'
import Login from './components/Login'


const App = () => {
  return (
    <div >
      <Navbar/>
       
       <Routes >

        <Route path='/' element={<Home/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/contact' element={<Contact/>}/>
         <Route path='/about' element={<About/>}/>
           <Route path='/login' element={<Login/>}/>

       </Routes>
        <Footer/>
    </div>
  )
}

export default App
