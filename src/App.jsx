import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Final from './components/Final'
import Vegetable from './components/Vegetable'
import Health from './components/Health'
import Petcare from './components/Petcare'
import Babycare from './components/Babycare'
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path ='/' element ={<Final/>}/>
        <Route path='/vegetable' element={<Vegetable/>}/>
        <Route path='/health' element={<Health/>}/>
        <Route path='/petcare' element={<Petcare/>}/>
         <Route path='/babycare' element={<Babycare/>}/>
      </Routes>
    </Router>
  )
}

export default App
