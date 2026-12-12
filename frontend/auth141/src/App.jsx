import React from 'react';
import {Routes, Route} from 'react-router-dom';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Home from './pages/Home.jsx';
import Form from './Form.jsx';



function App() {

  return (
    <div className="App">
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/login" element={<Login />} />
         <Route path="/signup" element={<Signup />} />
         <Route path="/form" element={<Form />} />
      </Routes>
    </div>
  )
}

export default App
