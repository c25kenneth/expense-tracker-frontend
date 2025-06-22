import React, { useEffect } from 'react'
import {
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  useNavigate, 
} from "react-router-dom"
import Login from "./pages/auth/Login"
import SignUp from './pages/auth/SignUp'
import Home from './pages/dashboard/Home'
import Income from './pages/dashboard/Income'
import Expense from './pages/dashboard/Expense'
import Error404 from './pages/Error404'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root/>}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/signup" element={<SignUp />}/>
        <Route path="/dashboard" element={<Home />}/>
        <Route path="/income" element={<Income />}/>
        <Route path="/expense" element={<Expense />}/>
        <Route path="*" element={<Error404/>}/>
      </Routes>
    </Router>
  )
}

export default App

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token"); 
  const navigate = useNavigate(); 

  if (isAuthenticated) {
    return <Navigate to={"/dashboard"}/>
  } else {
    return <Navigate to={"/login"}/>
  }
}
