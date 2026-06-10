import React from 'react'
import Navbar from './Navbar'
import { Routes , Route} from 'react-router-dom'
import Home from './navbar/Home'
import About from './navbar/About'
import Found from './navbar/Found'
import Contact from './navbar/Contact'
import Address from './navbar/Address'
import Navigation from './assets/navbar2.jsx/Navigation'

const App = () => {
  return (
    <div>
    <Navbar />
    <Navigation />
     
     <Routes>
       <Route path='/' element = {<Home />}/>
       <Route path='/about' element = {<About/>} />
       <Route path='/contact' element = {<Contact />}/>
       <Route path='/Address' element ={<Address/>} />
       <Route path='*' element = {<Found/>} />

     </Routes>
      
    </div>
  )
}

export default App
