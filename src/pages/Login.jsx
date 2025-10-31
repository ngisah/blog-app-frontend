import React, { useState, useContext} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { AuthContext } from "../context/authContext";



const Login = () => {
  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });
  const [err, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);


  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(inputs)
      navigate("/");
    } catch (err) {
      setError(err.response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='auth'>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <input type='text' placeholder='Username' name='username' onChange={handleChange} required />
            <input type='password' placeholder='Password' name='password' onChange={handleChange} required />
            <button className='login-btn' type='submit' disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            {err && <p className='error'>{err}</p>}
            <span>Don't you have an account? <Link to ='/register'>Register</Link></span>
        </form>
    </div>
  )
}

export default Login