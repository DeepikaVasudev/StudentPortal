
import { Route, Routes } from 'react-router-dom'

import './App.css'
import Login from './pages/Login'
import { useSelector } from 'react-redux';
import Dashboard from './pages/Dashboard';



function App() {

   const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  

  return (
    <>
    {isLoggedIn ? <Dashboard /> : <Login />}

   
    </>
  )
}

export default App
