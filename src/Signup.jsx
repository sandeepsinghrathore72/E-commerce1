import React, { useState } from 'react'
import './Signup.css'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
  const navigate = useNavigate()

  const [inputdata, setInputdata] = useState({
    name: "",
    email: "",
    phone: "",
    dateofbirth: "",
    password: "",
  })
  const [error, setError] = useState({})

  const formdata = (e) => {
    e.preventDefault()
    let errors = {}
    if (!inputdata.name) {
      errors.name = "Name is Required";
    } if (!inputdata.email) {
      errors.email = "Email is Required";
    } if (!inputdata.phone) {
      errors.phone = "Phone Number is Required";
    } if (!inputdata.dateofbirth) {
      errors.dateofbirth = "Date Of Birth is Required";
    } if (!inputdata.password) {
      errors.password = "Password is Required";
    }

    setError(errors)
    if (Object.keys(errors).length !== 0) {
      alert("Please all field are required")
      return
    }

      if(!(inputdata.phone.length===10)){
      alert("Please enter a valid mobile number")
      return
    }


    if (Object.keys(errors).length === 0) {
      alert("Signup Successfully")
      localStorage.setItem("signupdata", JSON.stringify(inputdata))
      setInputdata({
        name: "",
        email: "",
        phone: "",
        dateofbirth: "",
        password: "",
      })
      navigate("/")
    }

  }

  return (
    <div>
      <div className='parentdiv'>
        <div className='childdiv'>
          <form onSubmit={formdata}>

            <h2 className='signupnama'><b>Signup</b></h2>

            <label >UserName <br />
              <input type="text" placeholder='Enter your name' value={inputdata.name} onChange={(e) => setInputdata({ ...inputdata, name: e.target.value })} style={{
                border: error.name ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <label >Email <br />
              <input type="email" placeholder='Enter your email' value={inputdata.email} onChange={(e) => setInputdata({ ...inputdata, email: e.target.value })} style={{
                border: error.email ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <label >Phone Number <br />
              <input type="number" placeholder='Enter your phone number' value={inputdata.phone} onChange={(e) => setInputdata({ ...inputdata, phone: e.target.value })} style={{
                border: error.phone ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <label >Date Of Birth <br />
              <input type="date" placeholder='Enter your date of birth' value={inputdata.dateofbirth} onChange={(e) => setInputdata({ ...inputdata, dateofbirth: e.target.value })} style={{
                border: error.dateofbirth ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <label >Password <br />
              <input type="password" placeholder='Enter your password' value={inputdata.password} onChange={(e) => setInputdata({ ...inputdata, password: e.target.value })} style={{
                border: error.password ? "3px solid red" : "3px solid #211919ff",
              }} />
            </label> <br />

            <button className='signupbutton'>Sign up</button><br />

            <p className='buttonptag'>Go To :-<Link to={"/login"} className='gotologin'>Login</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup
