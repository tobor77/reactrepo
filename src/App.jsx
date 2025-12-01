import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './home'
import About from './about'
import Navbar from './navbar'
import Contacts from './contact'
import Courses from './courses'


export default function()
{
  return(
    <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contacts' element={<Contacts/>}/>
          <Route path='/courses' element={<Courses/>}/>
        </Routes>
    </BrowserRouter>
  )
} 