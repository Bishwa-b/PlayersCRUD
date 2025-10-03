import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AddPlayer from './components/AddPlayer'
import ShowPlayer from './components/ShowPlayer'


function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<AddPlayer/>}></Route>
      <Route path='/players' element={<ShowPlayer/>}></Route>
     </Routes>
    </>
  )
}

export default App
