import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Form from './components/Form'
import { useState } from 'react'

function App() {
  
 const [destinations, setDestinations] = useState({});

 const handleAddDestinations=(data)=>{
  setDestinations({...destinations,data})
  console.log("saved :",data);
  
 }
  return (
    <>
      <Header/>

      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Dashboard destinations={destinations} />}/>
        <Route path='/add' element={<Form onSave={handleAddDestinations}/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
