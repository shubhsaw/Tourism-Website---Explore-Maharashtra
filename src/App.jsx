import React from 'react'
import Login from './Login'
import Register from './register'
import Navigate from './Navigate'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <div>
      {/* <Register/> */}
      <Navigate/>
      <ToastContainer position="top-center" autoClose={2000}/>
    </div>
  )
}

export default App
