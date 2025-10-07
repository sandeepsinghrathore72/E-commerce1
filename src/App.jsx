import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
import Productdetail from './Productdetail.jsx'
// import ProtectedRoute from "./ProtectedRoute.jsx";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>

      {/* <Route path={"/"} element={
          <ProtectedRoute>
          <Header/>
        </ProtectedRoute>}/> */}
        <Route path={"/"} element={<Header/>}/>
      <Route path={"/signup"} element={<Signup/>}/>
      <Route path={"/login"} element={<Login/>}/>
       <Route path={"/product/:id"} element={<Productdetail/>}/>
      {/* <Route path={"/signup"} element={<Signup/>}/> */}
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
