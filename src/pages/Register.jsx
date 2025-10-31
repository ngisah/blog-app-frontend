import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'


const Register = () => {

  const [input, setInput] = useState({
    username:"",
    email:"",
    password:""
  })

  const [err, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setInput(prev=>({...prev, [e.target.name]: e.target.value}))
  }

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post("/auth/register", input)
      navigate("/login");
    } catch (err) {
      setError(err.response.data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='auth'>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
            <input required type='text' placeholder='Username' name='username' onChange={handleChange} />
            <input required type='email' placeholder='Email' name='email' onChange={handleChange}/>
            <input required type='password' placeholder='Password' name='password' onChange={handleChange}/>
            <button className='login-btn' type='submit' disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
            {err && <p className='error'>{err}</p>}
            <span>Do you have an account? <Link to ='/login'>Login</Link></span>
        </form>
    </div>
  )
}

export default Register