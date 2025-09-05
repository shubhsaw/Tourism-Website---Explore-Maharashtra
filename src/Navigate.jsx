import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './register'
import Login from './Login'
import AdminPanel from './AdminPanel'
import AddPlace from './AddPlace'
import Edit from './Edit'
import Read from './Read'

const Navigate = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/Login' element={<Login/>} />
        <Route path='/AdminPanel' element={<AdminPanel/>}/>
        <Route path='/AddPlace' element={<AddPlace/>}/>
        <Route path='/Edit/:id' element={<Edit/>}/>
        <Route path='/Read/:id' element={<Read/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Navigate
