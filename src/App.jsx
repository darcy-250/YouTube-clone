import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Video from './pages/Video/Video' // make sure this path is correct

const App = () => {

  const[sidebar,setSidebar]=useState(true);

  return (
    <div>
      <Navbar setSidebar={setSidebar}  />{/*passing the function as props */}
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar}  />} />{/*passing the function as props */} 
        {/* helps to go back to the home page */}
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
      </Routes>
    </div>
  )
}

export default App
