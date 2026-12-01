import React, { useState }  from 'react'
import { Link } from 'react-router-dom';

const Login = ({onLogin, error}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    

    onLogin({
      email,
      password
    });
 
  };


  return (
    <div>
      <h1>Welcome back</h1>

     <form onSubmit={handleSubmit}>
        
        <label htmlFor='email'>Email</label>
        <input
         type="email" 
         id="email" 
         value={email}
         onChange={(e) => setEmail(e.target.value)}
         placeholder='Enter your email' 
        />

        <label htmlFor='password'>Password</label>
        <input
         type="password"
         id="password"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
         placeholder='create your password'
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit">Sign In</button>
     </form>

      <Link to='/register'>Don't have an account? Register</Link>

    </div>
    
  )
}

export default Login
