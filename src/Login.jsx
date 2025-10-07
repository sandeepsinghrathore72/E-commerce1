import React, { useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {


  const navigate = useNavigate()

  const [inputdata, setInputdata] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState({})

  const formdata = (e) => {
    e.preventDefault()
    let errors = {}
    if (!inputdata.email) {
      errors.email = "Email is Required";
    } if (!inputdata.password) {
      errors.password = "Name is Required";
    }

    setError(errors)
    if (Object.keys(errors).length !== 0) {
      alert("Please all field are required")
      return
    }
    const signupdata = JSON.parse(localStorage.getItem("signupdata"))

    if (!(signupdata)) {
      alert("please first signup")
      navigate("/signup")
      return 
    }

    if (signupdata.email !== inputdata.email) {
      alert("Please enter a correct email")
      return
    } if (signupdata.password !== inputdata.password) {
      alert("Please enter a correct password")
      return
    }


    if (signupdata.email === inputdata.email && signupdata.password === inputdata.password) {
      if (Object.keys(errors).length === 0) {
        alert("Login Successfully")
        sessionStorage.setItem("logindata",JSON.stringify(inputdata))
        setInputdata({
          email: "",
          password: "",
        })
        navigate("/")
      }
    } else {
      alert("please enter a valid email and password")
      return
    }

  }

  return (
    <div>
      <div className='parentdivlogin'>
        <div className='childdivlogin'>
          <form onSubmit={formdata}>

            <h2 className='loginnama'><b>Login</b></h2>

            <label >Email <br />
              <input type="email" placeholder='Enter your email' value={inputdata.email} onChange={(e) => setInputdata({ ...inputdata, email: e.target.value })} style={{
                border: error.email ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <label >Password <br />
              <input type="password" placeholder='Enter your password' value={inputdata.password} onChange={(e) => setInputdata({ ...inputdata, password: e.target.value })} style={{
                border: error.password ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <button className='loginbutton'>Login</button><br />

            <p className='buttonptagsignup'>Go To :-<Link to={"/signup"} className='gotosignup'>Signup</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
